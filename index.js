while(true){
var a=parseInt(prompt("1st Number"));
var b=parseInt(prompt("2nd Number"));
var op=prompt("operator");
var res;
if(op.toLowerCase()==='exit'){
    console.log('calculator closed');
    break;
}
if(op==='+'){
    res=a+b;
    document.getElementById('output').innerHTML+='output is '+res;
    break;
}
else if(op==='-'){
    res=a-b;
        document.getElementById('output').innerHTML+='output is '+res;
    break;
}
else if(op==='*'){
    res=a*b;
        document.getElementById('output').innerHTML+='output is '+res;
    break;
}
else if(op==='/'){
    res=a/b;
        document.getElementById('output').innerHTML+='output is '+res;
    break;
}
else{
    res="invalid Operator"
}

}