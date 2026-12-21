
package jp.co.developersb.entity.chapter6_entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Entity
@Table(name = "productinfo6")
public class ProductInfo6 {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private Integer price;

    @Column(nullable = false)
    private Integer stock;

    @Column(nullable = false)
    private boolean published;

    protected ProductInfo6() {
    }

    public ProductInfo6(
            String name,
            Integer price,
            Integer stock,
            boolean published
    ) {
        this.name = name;
        this.price = price;
        this.stock = stock;
        this.published = published;
    }
}

