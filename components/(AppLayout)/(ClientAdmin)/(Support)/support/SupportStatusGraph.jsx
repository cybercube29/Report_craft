
import SpkEcharts from '@/shared/@spk-reusable-components/reusable-plugins/spk-echarts';
import { paddingColumns } from '@/utils/cssmodifiler'
import { Card, Col } from 'react-bootstrap'

const SupportStatusGraph = () => {
    const chartSeries = [
        {
            name: "Support Tickets",
            type: "pie",
            radius: "70%",
            center: ["50%", "55%"],
            minAngle: 25,
            minShowLabelAngle: 12,
            avoidLabelOverlap: false,
            data: [
                { value: 10, name: "Open Tickets" },
                { value: 30, name: "In Progress Tickets" },
                { value: 25, name: "Closed Tickets" },

            ],
            label: {
                fontFamily: "Poppins",
                fontSize: 11,
            },
        },
    ];

    const chartOptions = {
        tooltip: {
            trigger: "item",
            textStyle: { fontSize: 11, fontFamily: "Poppins" },
            formatter: (params) => `
        ${params.marker}
        <span style="font-family:Poppins; font-size:10px;">
          ${params.name}: <b>${params.value}</b> (${params.percent}%)
        </span>
      `,
        },

        legend: {
            orient: "vertical",
            left: "left",
            top: "top",
            padding: [0, 0, 0, 0],

            itemWidth: 8,
            itemHeight: 8,
            itemGap: 7,

            textStyle: {
                fontSize: 10,
                fontFamily: "Poppins",
            },

            formatter: (name) => {
                const item = chartSeries[0].data.find((d) => d.name === name);
                return `${name}: ${item?.value}`;
            },
        },

        color: ["#ff6b6b", "#ffc666", "#00cea0"],
    };
    return (
        <>
            <Col lg={6} className={`${paddingColumns}`}>
                <Card className="custom-card">
                    <Card.Header className="justify-content-between">
                        <div className="card-title">Support Ticket Overview By Status</div>
                    </Card.Header>

                    <Card.Body className="pb-0">
                        <SpkEcharts
                            chartOptions={chartOptions}
                            chartSeries={chartSeries}
                            id="echart-pie"
                            mainClass="echart-charts"
                        />
                    </Card.Body>
                </Card>
            </Col>
        </>
    )
}

export default SupportStatusGraph