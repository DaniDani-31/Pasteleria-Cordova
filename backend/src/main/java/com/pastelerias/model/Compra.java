package com.pastelerias.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "compras")
public class Compra {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id_compra;

    private Long id_cliente;  // FK hacia clientes.id_cliente
    private Long id_producto; // FK hacia productos.id_producto
    private Integer cantidad;
    private Double total;

    private LocalDateTime fecha_compra;

    // Getters y setters
    public Long getId_compra() { return id_compra; }
    public void setId_compra(Long id_compra) { this.id_compra = id_compra; }

    public Long getId_cliente() { return id_cliente; }
    public void setId_cliente(Long id_cliente) { this.id_cliente = id_cliente; }

    public Long getId_producto() { return id_producto; }
    public void setId_producto(Long id_producto) { this.id_producto = id_producto; }

    public Integer getCantidad() { return cantidad; }
    public void setCantidad(Integer cantidad) { this.cantidad = cantidad; }

    public Double getTotal() { return total; }
    public void setTotal(Double total) { this.total = total; }

    public LocalDateTime getFecha_compra() { return fecha_compra; }
    public void setFecha_compra(LocalDateTime fecha_compra) { this.fecha_compra = fecha_compra; }
}
