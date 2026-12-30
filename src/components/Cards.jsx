
import Card from './Card'

function Cards() {
  return (
    <div className='w-full'>
        <div className="content-shell py-12 sm:py-16 lg:py-20 flex flex-col gap-3 md:flex-row">
            <Card width ={"basis-1/3"} start={false} para={true}/>
            <Card width ={"basis-2/3"} start={true} para={false} hover="true"/>
        </div>

    </div>
  )
}

export default Cards