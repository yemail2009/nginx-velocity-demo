package com.example.seckill.controller;

import com.example.seckill.model.ApiResponse;
import com.example.seckill.model.Product;
import com.example.seckill.model.SeckillRequest;
import com.example.seckill.service.ProductService;
import com.example.seckill.service.VelocityService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Controller
@RequestMapping("/api/products")
public class ProductController {
    @Autowired
    private ProductService productService;

    @Autowired
    private VelocityService velocityService;

    // REST API 返回JSON
    @GetMapping
    @ResponseBody
    public ApiResponse<List<Product>> getAllProducts() {
        return ApiResponse.success(productService.getAllProducts());
    }

    @GetMapping("/{id}")
    @ResponseBody
    public ApiResponse<Product> getProduct(@PathVariable Long id) {
        return productService.getProductById(id)
                .map(ApiResponse::success)
                .orElseGet(() -> ApiResponse.error("Product not found"));
    }

    @PostMapping("/{id}/seckill")
    @ResponseBody
    public ApiResponse<String> seckill(@PathVariable Long id, @RequestBody SeckillRequest request) {
        // 简单的秒杀逻辑，实际项目中需要更复杂的并发控制
        boolean success = productService.reduceStock(id, request.getQuantity());
        if (success) {
            return ApiResponse.success("Seckill successful!");
        } else {
            return ApiResponse.error("Seckill failed, insufficient stock");
        }
    }

    // Velocity 模板渲染 - 直接使用 Velocity 引擎
    @GetMapping(value = "/view/{id}", produces = MediaType.TEXT_HTML_VALUE)
    @ResponseBody
    public String productDetailPage(@PathVariable Long id) {
        Product product = productService.getProductById(id)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        Map<String, Object> model = new HashMap<>();
        model.put("product", product);

        return velocityService.renderTemplate("product-detail.vm", model);
    }

    @GetMapping(value = "/list", produces = MediaType.TEXT_HTML_VALUE)
    @ResponseBody
    public String productListPage() {
        Map<String, Object> model = new HashMap<>();
        model.put("products", productService.getAllProducts());

        return velocityService.renderTemplate("product-list.vm", model);
    }
}