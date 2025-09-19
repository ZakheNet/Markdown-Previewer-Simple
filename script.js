const splitEl=document.getElementById("splitSelect")

let splitView=splitEl.value

console.log(splitView)

function SplitView(){
    splitView=splitEl.value
    console.log(splitView)
    SetPlitView()
}

SetPlitView()

function SetPlitView(){
    document.getElementById("main").setAttribute("class",`main ${splitView}`)
}

function ClearText(){
    document.getElementById("editor").innerHTML=null
    document.getElementById("editor").value=""
}



const editor = document.getElementById('editor'); const preview = document.getElementById('preview'); function updatePreview() { preview.innerHTML = marked.parse(editor.value); } editor.addEventListener('input', updatePreview); updatePreview();