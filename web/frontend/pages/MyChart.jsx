import React, { useEffect, useRef } from "react";
import Chart from "chart.js/auto";
import { LegacyCard, Page } from "@shopify/polaris";

function MyChart() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const data = [
      { year: 2010, count: 10 },
      { year: 2011, count: 20 },
      { year: 2012, count: 15 },
      { year: 2013, count: 25 },
      { year: 2014, count: 22 },
      { year: 2015, count: 30 },
      { year: 2016, count: 28 },
    ];

    const chart = new Chart(canvasRef.current, {
      type: "bar",
      data: {
        labels: data.map(row => row.year),
        datasets: [
          {
            label: "Acquisitions by year",
            data: data.map(row => row.count),
            backgroundColor: "#d10a0f"
          }
        ]
      }
    });

    // cleanup (important)
    return () => {
      chart.destroy();
    };
  }, []);

  return (
    <>
      <Page title="Product">
        <LegacyCard sectioned>
          <div className="chart-wr">
            <canvas ref={canvasRef} width="1000" ></canvas>
          </div>

        </LegacyCard>
      </Page>

    </>
  );
}

export default MyChart;