package jp.co.developersb.config.chapter7_config;

import jp.co.developersb.entity.chapter7_entity.AppUser7;
import jp.co.developersb.entity.chapter7_entity.ProductInfo7;
import jp.co.developersb.entity.chapter7_entity.Role7;
import jp.co.developersb.repository.chapter7_repository.AppUserRepository7;
import jp.co.developersb.repository.chapter7_repository.ProductRepository7;
import org.springframework.boot.ApplicationRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DataInitializer7 {

    @Bean
    ApplicationRunner initChapter7Data(
            AppUserRepository7 appUserRepository,
            ProductRepository7 productRepository,
            PasswordEncoder passwordEncoder
    ){
        return args -> {
            if (appUserRepository.count() == 0){
                appUserRepository.save(new AppUser7("user", passwordEncoder.encode("password"), Role7.ROLE_USER));
                appUserRepository.save(new AppUser7("admin", passwordEncoder.encode("password"), Role7.ROLE_ADMIN));
            }

            if (productRepository.count() == 0){
                productRepository.save(new ProductInfo7("いちごタピオカミルクティー", 420, 16, true));
                productRepository.save(new ProductInfo7("ほうじ茶タピオカミルクティー", 580, 22, true));
                productRepository.save(new ProductInfo7("ハニーバターワッフル", 760, 9, true));
                productRepository.save(new ProductInfo7("ハニーキャラメルザッハトルテ", 1280, 4, true));
            }
        };
    }
}
