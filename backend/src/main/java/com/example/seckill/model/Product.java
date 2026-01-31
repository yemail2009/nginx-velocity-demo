package com.example.seckill.model;

import lombok.Data;
import java.math.BigDecimal;

@Data
public class Product {
    private Long id;
    private String name;
    private String description;
    private BigDecimal price;
    private Integer stock; // 库存
    private Integer seckillStock; // 秒杀库存
    private BigDecimal seckillPrice; // 秒杀价格
    private Long startTime; // 秒杀开始时间
    private Long endTime; // 秒杀结束时间
}