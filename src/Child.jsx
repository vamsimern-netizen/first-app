import './child.css'
function Child(props){
    console.log(props)
    return(
        <div class='parent'>
          Good afternoon {props.name} {props.age}
        </div>
    )
}
export default Child