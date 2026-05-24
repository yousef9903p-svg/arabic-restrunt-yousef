
let burgerBUN = document.getElementById("burger");
let hotdogBUN = document.getElementById("hotdog");
let burritoBUN = document.getElementById("burrito");
let kramelBUN = document.getElementById("kramel");
let makroniBUN = document.getElementById("makroni");
let pancakeBUN = document.getElementById("pancake");
let theBOXprice = document.querySelector(".theBOXtotale")
let theBOXtotal = document.querySelector(".total");
let thelist = document.querySelector(".listOFprice")
let total = 0;

hotdogBUN.onclick = function(){
    total += 10;

    theBOXprice.textContent = total;


    let li = document.createElement("li");

    li.textContent = "هوت دوق 10$";

    li.classList.add("food");

    document.body.appendChild(li);

    theBOXtotal.appendChild(li);

    thelist.appendChild(li)

    let dele = document.createElement("button");

    dele.textContent = "delete";

    dele.classList.add("delete");

    document.body.appendChild(dele);

    li.appendChild(dele);

    dele.onclick = function(){
        li.remove();
        total -= 10;
        theBOXprice.textContent = total;
    }
};

burgerBUN.onclick = function(){
    total += 7;

    theBOXprice.textContent = total;


    let li = document.createElement("li");

    li.textContent = "برقر 7$";

    li.classList.add("food");

    document.body.appendChild(li);

    theBOXtotal.appendChild(li);

    thelist.appendChild(li)

    let dele = document.createElement("button");

    dele.textContent = "delete";

    dele.classList.add("delete");

    document.body.appendChild(dele);

    li.appendChild(dele);

    dele.onclick = function(){
        li.remove();
        total -= 7;
        theBOXprice.textContent = total;
    }
};

burritoBUN.onclick = function(){
    total += 13;

    theBOXprice.textContent = total;


    let li = document.createElement("li");

    li.textContent = "بوريتو 13$";

    li.classList.add("food");

    document.body.appendChild(li);

    theBOXtotal.appendChild(li);

    thelist.appendChild(li)

    let dele = document.createElement("button");

    dele.textContent = "delete";

    dele.classList.add("delete");

    document.body.appendChild(dele);

    li.appendChild(dele);

    dele.onclick = function(){
        li.remove();
        total -= 13;
        theBOXprice.textContent = total;
    }
};

kramelBUN.onclick = function(){
    total += 11;

    theBOXprice.textContent = total;


    let li = document.createElement("li");

    li.textContent = "كراميل 11$";

    li.classList.add("food");

    document.body.appendChild(li);

    theBOXtotal.appendChild(li);

    thelist.appendChild(li)

    let dele = document.createElement("button");

    dele.textContent = "delete";

    dele.classList.add("delete");

    document.body.appendChild(dele);

    li.appendChild(dele);

    dele.onclick = function(){
        li.remove();
        total -= 11;
        theBOXprice.textContent = total;
    }
};

makroniBUN.onclick = function(){
    total += 17;

    theBOXprice.textContent = total;


    let li = document.createElement("li");

    li.textContent = "معكرونه 17$";

    li.classList.add("food");

    document.body.appendChild(li);

    theBOXtotal.appendChild(li);

    thelist.appendChild(li)

    let dele = document.createElement("button");

    dele.textContent = "delete";

    dele.classList.add("delete");

    document.body.appendChild(dele);

    li.appendChild(dele);

    dele.onclick = function(){
        li.remove();
        total -= 17;
        theBOXprice.textContent = total;
    }
};

pancakeBUN.onclick = function(){
    total += 14;

    theBOXprice.textContent = total;


    let li = document.createElement("li");

    li.textContent = "بانكيك 14$";

    li.classList.add("food");

    document.body.appendChild(li);

    theBOXtotal.appendChild(li);

    thelist.appendChild(li)

    let dele = document.createElement("button");

    dele.textContent = "delete";

    dele.classList.add("delete");

    document.body.appendChild(dele);

    li.appendChild(dele);

    dele.onclick = function(){
        li.remove();
        total -= 14;
        theBOXprice.textContent = total;
    }
};
