package com.pastelerias.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "contacto")
public class Contacto {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id_contacto;

    private String nombre;
    private String correo;
    private String telefono;
    private String mensaje;
    private LocalDateTime fecha_envio;

    // Getters y setters
    public Long getId_contacto() { return id_contacto; }
    public void setId_contacto(Long id_contacto) { this.id_contacto = id_contacto; }

    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }

    public String getCorreo() { return correo; }
    public void setCorreo(String correo) { this.correo = correo; }

    public String getTelefono() { return telefono; }
    public void setTelefono(String telefono) { this.telefono = telefono; }

    public String getMensaje() { return mensaje; }
    public void setMensaje(String mensaje) { this.mensaje = mensaje; }

    public LocalDateTime getFecha_envio() { return fecha_envio; }
    public void setFecha_envio(LocalDateTime fecha_envio) { this.fecha_envio = fecha_envio; }
}
