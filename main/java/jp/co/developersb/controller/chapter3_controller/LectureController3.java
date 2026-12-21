package jp.co.developersb.controller.chapter3_controller;

import jp.co.developersb.dto.chapter3_dto.CalcForm;
import jp.co.developersb.dto.chapter3_dto.DrinkForm;
import org.springframework.validation.BindingResult;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/chapter3-lecture")
public class LectureController3{

    @GetMapping("/message")
    public String message(){
        return "タピオカ";
    }

    @GetMapping("/drink")
    public String drink(@RequestParam String name){
        return "ドリンク名は" + name + "です。";
    }

    @GetMapping("/drink-2")
    public String drinkMulti(@RequestParam String name, @RequestParam int price){
        return name + "は" + price + "円です。";
    }

    @GetMapping("/drink-3")
    public String drinkFlexible(
            @RequestParam(required = false, defaultValue = "不明") String name
    ){
        return "ドリンク名は" + name + "です。";}

    @GetMapping("/drink-dto")
    public String drinkDto(DrinkForm form){
        return form.name() + "は" + form.price() + "円です。";
    }

    @GetMapping("/calc-valid")
    public String calc(@Valid CalcForm form2, BindingResult br){
        if (br.hasErrors()){
            return "入力値が不正です。";
        }
        int a = form2.a();
        int b = form2.b();
        int result = a * b;
        return a + " * " + b + "は" + result + "になります。";
    }

}