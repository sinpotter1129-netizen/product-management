package jp.co.developersb.repository.chapter6_repository;

import jp.co.developersb.entity.chapter6_entity.ProductInfo6;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductRepository extends JpaRepository<ProductInfo6, Long> {
    List<ProductInfo6> findByPublishedTrueOrderByIdDesc();
}
