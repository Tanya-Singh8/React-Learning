function Hello(){

    let myName="Tanya" //this is js function so,we can declare var
    let no=888;
    let fullName=()=>{
        return 'Tanya Singh'
    }

    //js XML code
    return(
        <p> Message no:{no} This is future speaking. I am a software Developer {fullName()}</p>
    )
}

export default Hello;