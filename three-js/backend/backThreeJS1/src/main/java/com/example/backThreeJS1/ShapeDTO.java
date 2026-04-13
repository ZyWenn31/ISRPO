package com.example.backThreeJS1;


public class ShapeDTO {

    private Long id;

    private String type;

    private Double x;

    private Double y;

    private Double z;

    private Double size;

    public ShapeDTO(Long id,String type, Double x, Double y, Double z, Double size) {
        this.id = id;
        this.type = type;
        this.x = x;
        this.y = y;
        this.z = z;
        this.size = size;
    }

    public ShapeDTO() {
    }

    // ===== getters & setters =====

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public Double getX() {
        return x;
    }

    public void setX(Double x) {
        this.x = x;
    }

    public Double getY() {
        return y;
    }

    public void setY(Double y) {
        this.y = y;
    }

    public Double getZ() {
        return z;
    }

    public void setZ(Double z) {
        this.z = z;
    }

    public Double getSize() {
        return size;
    }

    public void setSize(Double size) {
        this.size = size;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }
}

