package com.example.seckill.service;

import com.example.seckill.model.Product;
import org.springframework.stereotype.Service;
import javax.annotation.PostConstruct;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class ProductService {
    private List<Product> productList = new ArrayList<>();

    @PostConstruct
    public void init() {
        // 初始化一个商品用于演示
        Product product = new Product();
        product.setId(1L);
        product.setName("iPhone 15 Pro");
        product.setDescription("最新款苹果手机，搭载A17 Pro芯片");
        product.setPrice(new BigDecimal("9999.00"));
        product.setStock(100);
        product.setSeckillStock(10);
        product.setSeckillPrice(new BigDecimal("7999.00"));
        product.setStartTime(System.currentTimeMillis() - 1000 * 60 * 60); // 1小时前开始
        product.setEndTime(System.currentTimeMillis() + 1000 * 60 * 60 * 24); // 24小时后结束

        productList.add(product);
    }

    public List<Product> getAllProducts() {
        return new ArrayList<>(productList);
    }

    public Optional<Product> getProductById(Long id) {
        return productList.stream()
                .filter(p -> p.getId().equals(id))
                .findFirst();
    }

    public boolean reduceStock(Long productId, Integer quantity) {
        Optional<Product> productOpt = getProductById(productId);
        if (productOpt.isPresent()) {
            Product product = productOpt.get();
            if (product.getSeckillStock() >= quantity) {
                product.setSeckillStock(product.getSeckillStock() - quantity);
                return true;
            }
        }
        return false;
    }
}