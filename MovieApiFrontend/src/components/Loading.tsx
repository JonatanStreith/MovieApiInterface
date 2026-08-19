const LoadingScreen = () => {


    return (
<div className="bg-white p-12 rounded-xl shadow-sm border border-slate-200 text-center">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"/>
    <p className="text-slate-500">Hämtar data från servern...</p>
</div>
    )}

    export default LoadingScreen