async function getData() {

   let response = await fetch('github.com/adityas131/dbdemo/main/db.json');

    let data = await response.json();
    console.log( data );
}
getData();