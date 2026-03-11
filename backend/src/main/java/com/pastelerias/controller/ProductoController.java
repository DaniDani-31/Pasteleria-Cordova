package com.pastelerias.controller;

import com.google.common.base.Preconditions;
import com.pastelerias.model.Producto;
import com.pastelerias.repository.ProductoRepository;
import org.apache.commons.lang3.StringUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/productos")
public class ProductoController {

    private static final Logger logger = LoggerFactory.getLogger(ProductoController.class);

    @Autowired
    private ProductoRepository productoRepository;

    @GetMapping
    public List<Producto> listarProductos() {
        logger.info("Listando productos disponibles");
        return productoRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> obtenerProducto(@PathVariable Long id) {
        logger.info("Buscando producto con ID {}", id);
        return productoRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<?> crearProducto(@RequestBody Producto producto) {
        try {
            Preconditions.checkArgument(StringUtils.isNotBlank(producto.getNombreProducto()),
                    "El nombre del producto no puede estar vacío");
            Preconditions.checkArgument(producto.getPrecio() > 0, "El precio debe ser mayor a 0");

            Producto nuevo = productoRepository.save(producto);
            logger.info("Producto creado: {}", nuevo.getNombreProducto());
            return ResponseEntity.ok(nuevo);

        } catch (IllegalArgumentException e) {
            logger.error("Error al crear producto: {}", e.getMessage());
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> actualizarProducto(@PathVariable Long id, @RequestBody Producto productoActualizado) {
        logger.info("Actualizando producto con ID {}", id);
        return productoRepository.findById(id).map(producto -> {
            producto.setNombreProducto(productoActualizado.getNombreProducto());
            producto.setDescripcion(productoActualizado.getDescripcion());
            producto.setPrecio(productoActualizado.getPrecio());
            producto.setStock(productoActualizado.getStock());
            return ResponseEntity.ok(productoRepository.save(producto));
        }).orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/actualizar-stock/{id}")
    public ResponseEntity<?> actualizarStock(@PathVariable Long id, @RequestBody Integer nuevoStock) {
        logger.info("Actualizando stock del producto con ID {} a {}", id, nuevoStock);
        return productoRepository.findById(id).map(producto -> {
            producto.setStock(nuevoStock);
            productoRepository.save(producto);
            return ResponseEntity.ok("Stock actualizado correctamente");
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> eliminarProducto(@PathVariable Long id) {
        logger.info("Eliminando producto con ID {}", id);
        if (!productoRepository.existsById(id)) {
            logger.warn("Producto con ID {} no existe", id);
            return ResponseEntity.notFound().build();
        }
        productoRepository.deleteById(id);
        return ResponseEntity.ok("Producto eliminado correctamente");
    }
}
