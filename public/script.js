const button = document.getElementById("sendBtn");

const status = document.getElementById("status");

const tokens = document.getElementById("tokens");

const history = document.getElementById("history");

button.addEventListener("click", async () => {

    const response = await fetch("/api/test");

    const data = await response.json();

    tokens.innerText =
        response.headers.get("X-RateLimit-Remaining");

    const item = document.createElement("li");

    if(response.status===200){

        status.innerText="Allowed";

        status.className="success";

        item.innerText="✓ Request Allowed";

        item.className="success";

    }

    else{

        status.innerText="Too Many Requests";

        status.className="fail";

        item.innerText="✗ Too Many Requests";

        item.className="fail";

    }

    history.prepend(item);

});