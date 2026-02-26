let squad = [

    { id: 1, name: "Nguyen Van A", goals: 10, position: "FW" },

    { id: 2, name: "Tran Van B", goals: 5,  position: "MF" },

    { id: 3, name: "Le Van C",   goals: 0,  position: "DF" },

    { id: 4, name: "Pham Van D", goals: 12, position: "FW" },

    { id: 5, name: "Dang Van E", goals: 0,  position: "GK" }

];
let choose;
do{
    choose=prompt(`mời nhập lựa chọn:
        1. hiển thị danh sách đội bóng
        2. thêm cầu thủ mới
        3. tìm cầu thủ theo id
        4. cập nhật thành tích
        5. chuyển nhượng cầu thủ
        0. thoát chương trình`
    )
    switch (choose) {
        case 0:
            console.log("thoát chương trình");
            
            break;
        case 1:
            displayPlayers();
            break;
        case 2:
            findById();
            break;
        case 3:
            break;
        case 4:
            UpdateGo();
            break;
        case 5:
            break;
        default:
           console.log("lựa chọn không hợp lệ");
           
    }
}while (choose !=0);
function displayPlayers(){
    for (let i=0; i < squad.length; i++){
        console.log(`mã: ${squad[i].id} - ${squad[i].name} (${squad[i].position}) : ${squad[i].goals} `,
        );
        
    }
}
function addPlayer(){
    let name= prompt("nhập tên cầu thủ");
    let position= prompt("nhập vị trí");
    let goal = +prompt("số bàn thắng ghi được");
    let id= Math.floor(Math.random()*999999) + Date.now();
    let new_player={
        id:id,
        name:name,
        goals: goal,
        position: position,
    };
    squad.push(new_player);
    alert("thêm cầu thủ thành công!");
}
function findById(){
    let id= prompt("mời nhập id cầu thủ cần tìm kiếm!");
    let result= squad.find((item)=>item.id == id);
    if(result){
        console.log("có",result);
    }else{
        console.log(` không tìm thấy cầu thủ với id: ${id}`);
    }
}
function UpdateGo(){
    let id= prompt("nhập id cầu thủ vừa ghi bàn");
    let index_update= squad.findIndex(()=>{
        return item.id==id;
    })
    if(index_update!=-1){
        squad[index_update].goals=++
    }else{
        console.log(` không tìm thấy cầu thủ với id :${id}`);
        
    }
}