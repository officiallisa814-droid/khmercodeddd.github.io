function submit() {
        let yourNum1 = parseInt(document.getElementById("num1").value);
        let yourNum2 = parseInt(document.getElementById("num2").value);
        let scr = document.getElementById("score").value;
        let year = document.getElementById("age").value;
        // let old = document.getElementById("age").value;

            // if(isNaN(yourNum1) || isNaN(yourNum2)){
            //     alert("សូមបញ្ជូលតម្លៃទី១ និងតម្លៃទី២")
            // }

        document.getElementById("sum").innerHTML = "-ផលបូកគឺ៖" +" "+ (yourNum1 + yourNum2);
        document.getElementById("dok").innerHTML = "-ផលដកគឺ៖" +" "+ (yourNum1 - yourNum2);
        document.getElementById("jek").innerHTML = "-ផលគុណគឺ៖" +" "+ (yourNum1 * yourNum2);
        document.getElementById("kun").innerHTML = "-ផលចែកគឺ៖" +" "+ (yourNum1 / yourNum2);
        
        let r;
        if (scr >= 50 && scr<100 ) {
           r = "-លទ្ធផល៖​ បានជាប់";
        } else if(scr<50 && scr>0){
          r = "-លទ្ធផល៖ បានធ្លាក់";
        } else{
            r= "-លទ្ធផល៖ អ្នកបញ្ជូលពិន្ទុមិនត្រឹមត្រួវ";
        }
        document.getElementById("r").innerHTML = r;

        
        let a;
        if(yourNum1>yourNum2){
            a= "ការប្រៀបធៀប៖ តម្លៃទី១ធំជាង";
        } else if (yourNum2>yourNum1){
            a="ការប្រៀបធៀប៖ តម្លៃទី២ធំជាង";
        }else if(yourNum1==yourNum2){
            a="ការប្រៀបធៀប៖ តម្លៃទាំង២ស្មើរគ្នា";
        }else{
            a="សូមបញ្ជូលតម្លៃទី១​ និងតម្លៃ២";
        }
        document.getElementById("a").innerHTML = a;
        
        let y;
        if (year >= 13 && year <= 19) {
            y = "អាយុរបស់អ្នក៖ ស្ថិតក្នុងវ័យជំទង់";
        } else if (year < 13 && year>0) {
            y = "អាយុរបស់អ្នក៖ ស្ថិតនៅក្នុងវ័យកុមារ";
        } else if (year >= 20 && year <= 120) {
            y = "អាយុរបស់អ្នក៖ ស្ថិតនៅក្នុងវ័យមនុស្សធំ";
        } else{
            y="អាយុរបស់អ្នក៖ មិនត្រឹមត្រូវ";
        }

        document.getElementById("y").innerHTML = y;
      }