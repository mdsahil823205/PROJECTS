function openfeatures() {
    let AllElement = document.querySelectorAll(".elem");
    let ElemFullPage = document.querySelectorAll(".ElemFullPage");
    let ElemFullPageBackbtn = document.querySelectorAll(".ElemFullPage .back");

    AllElement.forEach((elem) => {
        elem.addEventListener("click", () => {
            ElemFullPage[elem.id].style.display = "block";
        });
    });
    ElemFullPageBackbtn.forEach((back) => {
        back.addEventListener("click", () => {
            ElemFullPage[back.id].style.display = "none";
        });
    });
}
openfeatures();
function todo() {
    let form = document.querySelector("form")
    let input = document.querySelector("input")
    let textarea = document.querySelector("textarea")
    let checkbox = document.querySelector('#checkbox')
    form.addEventListener(('submit'), (e) => {
        e.preventDefault()
        // console.log(input.value, textarea.value)
    })
}
todo()