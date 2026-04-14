import SpkEcharts from '@/shared/@spk-reusable-components/reusable-plugins/spk-echarts';
import { paddingColumns } from '@/utils/cssmodifiler'
import { Card, Col } from 'react-bootstrap'

const SupportUsersGraph = () => {


    

    //chart for support ticket by priority 
    const data = [
        {
            value: 12,
            name: "Low Priority",
            itemStyle: { color: "#00cea0" },
        },
        {
            value: 22,
            name: "Moderate Priority",
            itemStyle: { color: "#00a5e4" },
        },
        {
            value: 15,
            name: "High Priority",
            itemStyle: { color: "#ef476f" },
        },

    ];

    const StatusOptions = {
        tooltip: {
            trigger: "item",
            formatter: (p) => `
        <span style="font-family:Poppins; font-size:11px;">
          ${p.marker} ${p.name}: <b>${p.value}</b> (${p.percent}%)
        </span>
      `,
        },

        legend: {
            orient: "vertical",
            right: "right",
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
                const item = data.find((d) => d.name === name);
                return `${name}: ${item?.value ?? 0}`;
            },
        },

        series: [
            {
                name: "Evidence",
                type: "pie",
                radius: ["45%", "70%"],
                center: ["45%", "55%"],

                minAngle: 12,
                avoidLabelOverlap: false,

                label: {
                    show: true,
                    position: "outside",
                    fontFamily: "Poppins",
                    fontSize: 11,
                },

                labelLine: {
                    show: true,
                    length: 10,
                    length2: 8,
                },
                data,
            },
        ],
    };


    return (
        <>
            
            <Col lg={6} className={`${paddingColumns}`}>
                <Card className="custom-card">
                    <Card.Header>
                        <div className="card-title">Support Ticket Overview By Priority</div>
                    </Card.Header>

                    <Card.Body className="pt-0">
                        <SpkEcharts
                            chartOptions={StatusOptions}
                            chartSeries={StatusOptions.series}
                            id="evidence-pie-chart"
                            mainClass="echart-charts"
                        />
                    </Card.Body>
                </Card>
            </Col>
        </>
    )
}

export default SupportUsersGraph;
