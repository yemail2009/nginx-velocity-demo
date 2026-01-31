package com.example.seckill.model;

import lombok.Data;

@Data
public class SeckillRequest {
    private Long productId;
    private Integer quantity;
    private Long userId; // 模拟用户ID
}