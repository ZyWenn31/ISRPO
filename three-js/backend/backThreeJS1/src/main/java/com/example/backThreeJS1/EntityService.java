package com.example.backThreeJS1;

import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class EntityService {

    private final JpaRepository jpaRepository;
    public EntityService(JpaRepository jpaRepository) {
        this.jpaRepository = jpaRepository;
    }

    public List<ShapeDTO> getAllShapes() {
        List<ShapeDTO> shapeDTOList = new ArrayList<>();

        jpaRepository.findAll().forEach(savedShape -> {
            shapeDTOList.add(new ShapeDTO(savedShape.getId(), savedShape.getType(), savedShape.getPosX(), savedShape.getPosY(), savedShape.getPosZ(), savedShape.getSize()));
        });

        return shapeDTOList;
    }

    public ShapeDTO createShape(ShapeDTO shapeDTO) {
        ShapeEntity shapeEntity = new ShapeEntity();
        shapeEntity.setPosX(shapeDTO.getX());
        shapeEntity.setPosY(shapeDTO.getY());
        shapeEntity.setPosZ(shapeDTO.getZ());
        shapeEntity.setSize(shapeDTO.getSize());
        shapeEntity.setType(shapeDTO.getType());

        jpaRepository.save(shapeEntity);

        return shapeDTO;
    }

    public void deleteShape(Long id) {
        jpaRepository.deleteById(id);
    }
}
