package com.example.three_js1.controller;

import com.example.three_js1.model.Shape;
import com.example.three_js1.service.ShapeService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/shape")
public class Controller {
    private final ShapeService shapeService;

    public Controller(ShapeService shapeService) {
        this.shapeService = shapeService;
    }

    @GetMapping
    public List<Shape> getAllShapes() {
        return shapeService.findAll();
    }

    @PostMapping
    public ResponseEntity<Void> createShape(@RequestBody Shape shape) {

        shapeService.save(shape);
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteShape(@PathVariable Long id) {
        shapeService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
