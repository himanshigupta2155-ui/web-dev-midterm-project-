
    const obj={
        name:"Himanshi",
        age:20,
        isPresent:true,
        college:"SST",
        hobbies:["Badminton","coding"],
    }
    console.log(obj)
    localStorage.setItem("person",JSON.stringify(obj))
    const val=JSON.parse(localStorage.getItem("person"));
    console.log(val);