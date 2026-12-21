package jp.co.developersb.controller.chapter7_controller;

import jakarta.validation.Valid;
import jp.co.developersb.dto.chapter7_dto.ProductForm7;
import jp.co.developersb.entity.chapter7_entity.ProductInfo7;
import jp.co.developersb.service.chapter7_service.ProductService7;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;


@RestController
public class AdminProductController7 {

    private final ProductService7 productService;

    public AdminProductController7(ProductService7 productService){
        this.productService = productService;
    }

    @GetMapping("/api/product-management")
    public List<ProductInfo7> index(){
        return productService.findAllProducts();
    }

    @PostMapping("/api/product-registration")
    @ResponseStatus(HttpStatus.CREATED)
    public ProductInfo7 store(@Valid @RequestBody ProductForm7 form){
        try {
            return productService.create(form);
        } catch (IllegalArgumentException e) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    e.getMessage()
            );
        }
    }

    @PostMapping("/api/product-management/{id}/publish")
    public ProductInfo7 publish(@PathVariable Long id){
        return productService.publish(id);
    }

    @PostMapping("/api/product-management/{id}/hide")
    public ProductInfo7 hide(@PathVariable Long id){
        return productService.hide(id);
    }

    // 商品を削除
    @DeleteMapping("/api/product-management/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        productService.delete(id);
    }

}
