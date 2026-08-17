
const Actor = ({actor}) => {


    return (<>
    <div className="rounded-xl flex flex-row gap-4 w-auto">
    
<span className="font-bold">{actor.name}</span>
<span>{actor.birthYear}</span>
</div>


    </>)}

    export default Actor