package com.example.backThreeJS1;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/shapes")
@CrossOrigin(origins = "http://localhost:5246")
public class Controller {
    private final EntityService entityService;
    public Controller(EntityService entityService) {
        this.entityService = entityService;
    }

    @GetMapping
    public List<ShapeDTO> getAllShapes() {
        return entityService.getAllShapes();
    }


    @PostMapping
    public ResponseEntity<ShapeDTO> createShape(
            @RequestBody ShapeDTO shapeDto) {

        ShapeDTO savedShape = entityService.createShape(shapeDto);
        return ResponseEntity.ok(savedShape);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteShape(@PathVariable Long id) {
        entityService.deleteShape(id);
        return ResponseEntity.noContent().build();
    }
}
