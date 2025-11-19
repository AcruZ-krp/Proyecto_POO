function run() {
    var html = document.getElementById("htmlTexTarea").value;
    var css = "<style>" + document.getElementById("cssTexTarea").value + "</style>";
    var js = "<script>" + document.getElementById("jsTexTarea").value + "</script>";
    var frame = document.getElementById("output");

    if (!html && !css && !js){
        frame.contentDocument.open();
        frame.contentDocument.write("<p style='color:gray; font-family:sans-serif;'>Sin contenido</p>");
        frame.contentDocument.close();
        return;
    }else{
    const output = document.getElementById("output").contentWindow.document;
    output.open();
    output.write(html + css + js);
    output.close();
    }
    
}
