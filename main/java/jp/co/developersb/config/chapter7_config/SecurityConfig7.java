package jp.co.developersb.config.chapter7_config;

import jp.co.developersb.service.chapter7_service.AppUserDetailsService7;
import org.springframework.core.annotation.Order;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.HttpStatusEntryPoint;

@Configuration
public class SecurityConfig7 {

    @Bean
    @Order(1)
    public SecurityFilterChain chapter7SecurityFilterChain(
            HttpSecurity http,
            AppUserDetailsService7 appUserDetailsService7,
            PasswordEncoder passwordEncoder
    ) throws Exception {

        http.securityMatcher("/api/**");

        DaoAuthenticationProvider authenticationProvider =
                new DaoAuthenticationProvider(appUserDetailsService7);

        authenticationProvider.setPasswordEncoder(passwordEncoder);

        http
                .authenticationProvider(authenticationProvider)
                .csrf(csrf -> csrf.disable())
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers(HttpMethod.GET, "/api/auth/status").permitAll()
                        .requestMatchers(HttpMethod.POST, "/api/login").permitAll()
                        .requestMatchers(HttpMethod.GET, "/api/product-management").hasAuthority("ROLE_ADMIN")
                        .requestMatchers(HttpMethod.POST, "/api/product-registration").hasAuthority("ROLE_ADMIN")
                        .requestMatchers(HttpMethod.POST, "/api/product-management/**").hasAuthority("ROLE_ADMIN")
                        .requestMatchers(HttpMethod.POST, "/api/logout").authenticated()
                        .anyRequest().authenticated()
                )

                .formLogin(login -> login
                        .loginProcessingUrl("/api/login")
                        .successHandler((request,response,authentcation) -> {
                            response.setStatus(HttpStatus.OK.value());
                            response.setContentType("application/json");
                            response.getWriter().write("{\"authenticated\":true}");
                        })
                        .failureHandler((request,response,exception) -> {
                            response.sendError(HttpStatus.UNAUTHORIZED.value());
                        })
                        .permitAll()
                )

                .logout(logout -> logout
                        .logoutUrl("/api/logout")
                        .logoutSuccessHandler((request,response,authentication) -> {
                            response.setStatus(HttpStatus.NO_CONTENT.value());
                        })
                        .permitAll()
                )

                .exceptionHandling(exception -> exception
                        .authenticationEntryPoint(new HttpStatusEntryPoint(HttpStatus.UNAUTHORIZED))
                );

        return http.build();
    }
}
