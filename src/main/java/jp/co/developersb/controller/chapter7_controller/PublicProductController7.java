package jp.co.developersb.controller.chapter7_controller;

import jp.co.developersb.entity.chapter7_entity.ProductInfo7;
import jp.co.developersb.service.chapter7_service.ProductService7;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class PublicProductController7 {

    private final ProductService7 productService;

    public PublicProductController7(ProductService7 productService) {
        this.productService = productService;
    }

    @GetMapping("/api/products")
    public List<ProductInfo7> index() {
        return productService.findPublishedProducts();
    }
}
