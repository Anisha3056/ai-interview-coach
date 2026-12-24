import {

    ResponsiveContainer,

    LineChart,

    Line,

    CartesianGrid,

    XAxis,

    YAxis,

    Tooltip

} from "recharts";

function ProgressChart({

    history

}){

    const data = history.map(

        (item,index)=>({

            interview:index+1,

            score:item.score

        })

    );

    return(

        <div className="chart-card">

            <h2>

                Performance Trend

            </h2>

            <ResponsiveContainer
                width="100%"
                height={300}
            >

                <LineChart data={data}>

                    <CartesianGrid strokeDasharray="3 3"/>

                    <XAxis dataKey="interview"/>

                    <YAxis/>

                    <Tooltip/>

                    <Line

                        type="monotone"

                        dataKey="score"

                        stroke="#7c3aed"

                        strokeWidth={3}

                    />

                </LineChart>

            </ResponsiveContainer>

        </div>

    );

}

export default ProgressChart;