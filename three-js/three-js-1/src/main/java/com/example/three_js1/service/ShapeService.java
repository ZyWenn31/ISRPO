package com.example.three_js1.service;

import com.example.three_js1.model.Shape;
import com.example.three_js1.repository.ShapeRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ShapeService {
    private final ShapeRepository shapeRepository;

    public ShapeService(ShapeRepository shapeRepository) {
        this.shapeRepository = shapeRepository;
    }


    public List<Shape> findAll() {
        return shapeRepository.findAll();
    }

    public void save(Shape shape) {
        shapeRepository.save(shape);
    }

    public void delete(Long id) {
        shapeRepository.deleteById(id);
    }
}
