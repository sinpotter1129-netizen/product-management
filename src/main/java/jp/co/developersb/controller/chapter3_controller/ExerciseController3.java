package jp.co.developersb.controller.chapter3_controller;

import jp.co.developersb.dto.chapter3_dto.CalcForm;
import org.springframework.validation.BindingResult;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;


@RestController
@RequestMapping("/chapter3-exercise")
public class ExerciseController3{

    //http://localhost:8081/chapter3-exercise/message
    @GetMapping("/message")
    public String message(){
        return "タピオカミルクティー";
    }

    @GetMapping("/drink")
    public String drink(@RequestParam String name){
        return "ドリンク名は" + name + "です。";
    }

    @GetMapping("/drink-2")
    public String drinkMulti(@RequestParam String name, @RequestParam int price){
        return name + "は" + price + "円です。";
    }

    //http://localhost:8081/chapter3-exercise/drink-flexible?name=coffee&size=L
    @GetMapping("/drink-flexible")
    public String drinkFlexible(
            @RequestParam(required = false, defaultValue = "不明") String name,
            @RequestParam(required = true, defaultValue = "M") String size
    ){
        return name + "の" + size + "サイズですね。";
    }

    //http://localhost:8081/chapter3-exercise/calc-dto?a=3&b=4
    @GetMapping("/calc-dto")
    public String calcDto(CalcForm form){
        int a = form.a();
        int b = form.b();
        int result = form.a() * form.b();
        return a + " * " + b + "は" + result + "になります。";
    }

    //正しい例：http://localhost:8081/chapter3-exercise/calc-valid?id=aaaa&pasword=bbbbbbbb
    //エラー例：http://localhost:8081/chapter3-exercise/calc-valid?id=aaaa
    @GetMapping("/calc-valid")
    public String calc(@Valid CalcForm form2, BindingResult br){
        if (br.hasErrors()) {
            return "IDまたはパスワードを正しく設定してください。";
        }
        return "ログインに成功しました！";
    }
}