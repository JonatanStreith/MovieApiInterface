
const Review = ({review}) => {


    return (<>
    <div className="rounded-xl flex flex-row w-auto">
    <div className="rounded-xl border-slate-900 border flex flex-col w-1/4 p-4 m-4">
<span className="font-bold">{review.reviewerName}</span>
<span>Betyg: {review.rating}/5</span>
</div>

<div className="rounded-xl bg-slate-100 border-slate-900 border flex flex-col w-3/4 p-4 m-4">
    <span>{review.comment}</span>
</div>
</div>
    
    </>)}

    export default Review