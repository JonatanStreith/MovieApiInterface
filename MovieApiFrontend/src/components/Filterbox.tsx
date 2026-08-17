interface Props {
    filter: (filterValue: string) => void
}

const FilterBox = ({filter}: Props) => {

//När en metod körs, anropa filter(sträng)

    return (<>
    <div className="bg-slate-200 rounded-xl border border-slate-900 flex flex-col w-3/4 gap-6 p-6 m-6">
    <select name="Genres" id="Genres" onChange={(e) => filter(e.target.value)}>
  <option value="Action">Action</option>
  <option value="Comedy">Comedy</option>
  <option value="Thriller">Thriller</option>
  <option value="Documentary">Documentary</option>
  <option value="Erotica">Erotica</option>  
  <option value="All">All</option>
</select>
    </div>
    </>)
}

export default FilterBox