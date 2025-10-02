const numBtns = 10;

let btnArray = []

let originalColors = [];

for(let i = 0; i < numBtns; i++)
{
    btnArray.push(document.createElement("button"));

    btnArray[i].innerText = `${i+1}`;

    document.getElementById("btn-container").appendChild(btnArray[i]);
}

setRandomColors();

for(let i = 0; i < numBtns; i++)
{
    originalColors.push(btnArray[i].style.backgroundColor);
}

function select(choice)
{
    if(choice.value === "")
    {
        return;
    }
    if(choice.value === "red")
    {
        setColors("#ff0000");
        return;
    }
    if(choice.value === "green")
    {   
        setColors("#00ff00");
        return;
    }
    if(choice.value === "blue")
    {
        setColors("#0000ff");
        return;
    }
    if(choice.value === "random")
    {
        setRandomColors();
        return;
    }
    if(choice.value === "reset")
    {
        resetColors();
        return;
    }

}

function setRandomColors()
{
    for(let i = 0; i < btnArray.length; i++)
    {
        btnArray[i].style.backgroundColor = `hsl(${Math.floor(Math.random()*360)}, 90%, 54%)`;
    }
}

function resetColors()
{
    for(let i = 0; i < btnArray.length; i++)
    {
        btnArray[i].style.backgroundColor = originalColors[i];
    }
}

function setColors(color)
{
    for(let i = 0; i < btnArray.length; i++)
    {
        btnArray[i].style.backgroundColor = color;
    }
}
