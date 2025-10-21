package com.pastelerias.controller;

import com.pastelerias.model.Cliente;
import com.pastelerias.model.Rol;
import com.pastelerias.repository.ClienteRepository;
import com.pastelerias.repository.RolRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/clientes")
@CrossOrigin(origins = "http://localhost:3000") // Puerto del frontend (Next.js)
public class ClienteController {

    @Autowired
    private ClienteRepository clienteRepository;

    @Autowired
    private RolRepository rolRepository;

    /**
     * Registrar cliente.
     * - Si no envían rol, se asigna por defecto rol = 2 (Cliente).
     * - Devuelve mensaje y código HTTP apropiado.
     */
    @PostMapping("/registrar")
    public ResponseEntity<Map<String, Object>> registrarCliente(@RequestBody Cliente cliente) {
        Map<String, Object> response = new HashMap<>();
        try {
            if (cliente.getCorreo() == null || cliente.getContrasena() == null) {
                response.put("status", "error");
                response.put("mensaje", "Correo y contraseña son obligatorios");
                return ResponseEntity.badRequest().body(response);
            }

            if (clienteRepository.existsByCorreo(cliente.getCorreo())) {
                response.put("status", "error");
                response.put("mensaje", "El correo ya está registrado");
                return ResponseEntity.badRequest().body(response);
            }

            // Asignar rol por defecto (2 = Cliente) si no se proporciona
            if (cliente.getRol() == null) {
                Optional<Rol> rolClienteOpt = rolRepository.findById(2L);
                if (rolClienteOpt.isPresent()) {
                    cliente.setRol(rolClienteOpt.get());
                } else {
                    // Si no existe la fila roles(2), crear temporalmente o devolver error
                    response.put("status", "error");
                    response.put("mensaje", "Rol por defecto (Cliente) no encontrado en la BD");
                    return ResponseEntity.internalServerError().body(response);
                }
            } else {
                // Si el cliente envía solo el id en el objeto rol (caso posible),
                // intentar resolver el Rol completo
                Rol r = cliente.getRol();
                if (r.getId_rol() != null) {
                    rolRepository.findById(r.getId_rol()).ifPresent(cliente::setRol);
                }
            }

            Cliente guardado = clienteRepository.save(cliente);
            response.put("status", "ok");
            response.put("mensaje", "Cliente registrado correctamente");
            // devolver id y nombre para uso inmediato del frontend si se desea
            Map<String, Object> data = new HashMap<>();
            data.put("id_cliente", guardado.getId_cliente());
            data.put("nombre_completo", guardado.getNombre_completo());
            data.put("correo", guardado.getCorreo());
            data.put("rol_id", guardado.getRol() != null ? guardado.getRol().getId_rol() : null);
            data.put("rol_nombre", guardado.getRol() != null ? guardado.getRol().getNombre_rol() : null);
            response.put("cliente", data);

            return ResponseEntity.ok(response);
        } catch (Exception e) {
            response.put("status", "error");
            response.put("mensaje", "Error al registrar: " + e.getMessage());
            return ResponseEntity.internalServerError().body(response);
        }
    }

    /**
     * Login: valida correo + contraseña y devuelve datos del cliente.
     * Respuesta: JSON plano con campos útiles para el frontend.
     */
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Cliente datosLogin) {
        if (datosLogin.getCorreo() == null || datosLogin.getContrasena() == null) {
            return ResponseEntity.badRequest().body(Map.of("mensaje", "Correo y contraseña son obligatorios"));
        }

        Cliente clienteExistente = clienteRepository.findByCorreo(datosLogin.getCorreo());
        if (clienteExistente == null) {
            return ResponseEntity.status(401).body(Map.of("mensaje", "El correo no está registrado"));
        }

        // Comparación simple de texto (en producción usar hashing)
        if (!clienteExistente.getContrasena().equals(datosLogin.getContrasena())) {
            return ResponseEntity.status(401).body(Map.of("mensaje", "Contraseña incorrecta"));
        }

        // Construir respuesta con rol tanto id como nombre para evitar ambigüedades en frontend
        Map<String, Object> resp = new HashMap<>();
        resp.put("id_cliente", clienteExistente.getId_cliente());
        resp.put("nombre_completo", clienteExistente.getNombre_completo());
        resp.put("correo", clienteExistente.getCorreo());
        if (clienteExistente.getRol() != null) {
            resp.put("rol_id", clienteExistente.getRol().getId_rol());
            resp.put("rol_nombre", clienteExistente.getRol().getNombre_rol());
        } else {
            resp.put("rol_id", null);
            resp.put("rol_nombre", null);
        }

        return ResponseEntity.ok(resp);
    }

    // Listar todos los clientes
    @GetMapping
    public Iterable<Cliente> listarClientes() {
        return clienteRepository.findAll();
    }

    // Obtener cliente por id
    @GetMapping("/{id}")
    public ResponseEntity<?> obtenerCliente(@PathVariable Long id) {
        return clienteRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    // Actualizar cliente
    @PutMapping("/{id}")
    public ResponseEntity<?> actualizarCliente(@PathVariable Long id, @RequestBody Cliente cliente) {
        return clienteRepository.findById(id).map(existing -> {
            existing.setNombre_completo(cliente.getNombre_completo());
            existing.setCorreo(cliente.getCorreo());
            existing.setContrasena(cliente.getContrasena());
            // Si envían rol como objeto con id, resolverlo
            if (cliente.getRol() != null && cliente.getRol().getId_rol() != null) {
                rolRepository.findById(cliente.getRol().getId_rol()).ifPresent(existing::setRol);
            }
            Cliente actualizado = clienteRepository.save(existing);

            // devolver el cliente actualizado (puedes ajustar lo que necesites)
            Map<String, Object> resp = new HashMap<>();
            resp.put("id_cliente", actualizado.getId_cliente());
            resp.put("nombre_completo", actualizado.getNombre_completo());
            resp.put("correo", actualizado.getCorreo());
            resp.put("rol_id", actualizado.getRol() != null ? actualizado.getRol().getId_rol() : null);
            resp.put("rol_nombre", actualizado.getRol() != null ? actualizado.getRol().getNombre_rol() : null);
            return ResponseEntity.ok(resp);
        }).orElseGet(() -> ResponseEntity.notFound().build());
    }

    // Eliminar cliente
    @DeleteMapping("/{id}")
    public ResponseEntity<?> eliminarCliente(@PathVariable Long id) {
        if (!clienteRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        clienteRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
