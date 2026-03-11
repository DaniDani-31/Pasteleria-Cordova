
package com.pastelerias.service.impl;

import com.pastelerias.model.Compra;
import com.pastelerias.model.DetalleCompra;
import com.pastelerias.model.Producto;
import com.pastelerias.dto.CompraDTO;
import com.pastelerias.dto.VentasProductoDTO;
import com.pastelerias.repository.CompraRepository;
import com.pastelerias.repository.DetalleCompraRepository;
import com.pastelerias.service.CompraService;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
public class CompraServiceImpl implements CompraService {

    private final CompraRepository compraRepository;
    private final DetalleCompraRepository detalleCompraRepository;

    public CompraServiceImpl(CompraRepository compraRepository, DetalleCompraRepository detalleCompraRepository) {
        this.compraRepository = compraRepository;
        this.detalleCompraRepository = detalleCompraRepository;
    }

    @Override
    public List<Compra> listarCompras() {
        return compraRepository.findAll();
    }

    @Override
    public Compra obtenerPorId(Long id) {
        return compraRepository.findById(id).orElse(null);
    }

    @Override
    @Transactional
    public Compra registrarCompra(Compra compra) {

        // Fuerza el estado a PAGADO
        compra.setEstado("Pendiente");

        for (DetalleCompra detalle : compra.getDetalles()) {
            if (detalle.getProducto() == null && detalle.getIdProductoTemp() != null) {
                Producto prod = new Producto();
                prod.setIdProducto(detalle.getIdProductoTemp());
                detalle.setProducto(prod);
            }
            detalle.setCompra(compra);
        }

        double total = compra.getDetalles().stream()
                .mapToDouble(DetalleCompra::getSubtotal)
                .sum();
        compra.setTotal(total);

        Compra compraGuardada = compraRepository.save(compra);
        detalleCompraRepository.saveAll(compra.getDetalles());

        return compraGuardada;
    }

    @Override
    @Transactional
    public void eliminar(Long id) {
        compraRepository.deleteById(id);
    }

    @Override
    @Transactional
    public List<Compra> listarComprasPorCliente(Long idCliente) {
        return compraRepository.findByCliente_IdCliente(idCliente);
    }

    @Override
    public List<CompraDTO> listarDetallesCompraPorCliente(Long idCliente) {
        return compraRepository.findDetallesCompraPorCliente(idCliente);
    }

    @Override
    public double obtenerTotalVentas() {
        return compraRepository.obtenerTotalVentas();
    }

    @Override
    public List<VentasProductoDTO> obtenerVentasPorProducto() {
        return compraRepository.obtenerVentasPorProducto();
    }

    @Override
    public String obtenerClienteConMasCompras() {
        Object[] data = compraRepository.obtenerClienteConMasCompras();

        if (data == null || data.length == 0 || data[0] == null) {
            return "Ninguno";
        }

        return (String) data[0];
    }

    @Override
    @Transactional
    public ResponseEntity<?> actualizarEstadoCompra(Long idCompra, String nuevoEstado) {
        Compra compra = compraRepository.findById(idCompra).orElse(null);
        if (compra != null) {
            compra.setEstado(nuevoEstado);
            compraRepository.save(compra);
            return ResponseEntity.ok("Estado actualizado correctamente");
        } else {
            return ResponseEntity.notFound().build();
        }
    }
}
