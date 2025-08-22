function Amountchange(){
            document.getElementById("txtamount").value=document.getElementById("rangeamount").value;
           }
           function Yearchange(){
               document.getElementById("txtyear").value=document.getElementById("rangeyear").value;
           }
           function Ratechange(){
               document.getElementById("txtrate").value=document.getElementById("rangerate").value;
           }
           function CalculateClick(){
               var p=parseInt(document.getElementById("txtamount").value);
               var r=parseFloat(document.getElementById("txtrate").value)/100/12;
               var n=parseInt(document.getElementById("txtyear").value)*12;

               var emi=p*r/(1-((1/(1+r)**n)));
               document.getElementById("result").innerHTML=emi;
           }                