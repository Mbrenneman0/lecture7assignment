function createTable()
{
    if(document.getElementById("mult-table") !== null)
    {
        document.getElementById("table-div").removeChild(document.getElementById("mult-table"));
    }
    
    let x = Number(prompt("Enter a number"));

    while(isNaN(x))
    {
        x = Number(window.prompt("a REAL number!:"));
    }

    newTable = document.createElement("table");

    newTable.id = "mult-table";

    htmlString='<tr>'

    for(let i = 1; i <= 10; i++)
    {
        htmlString += `<th>${i}</th>`;
    }

    htmlString += '</tr><tr id = "mult-row"></tr>'

    newTable.innerHTML = htmlString;

    document.getElementById("table-div").appendChild(newTable);

    for(let i = 1; i <=10; i++)
    {
        let item = document.createElement("td");

        item.innerText = `${x*i}`;

        document.getElementById("mult-row").appendChild(item);
    }


}