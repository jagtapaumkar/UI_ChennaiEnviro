var EchartsPieDonutDark = function () {


    //
    // Setup module components
    //

    // Basic donut chart
    var _scatterPieDonutDarkExample = function () {
        if (typeof echarts == 'undefined') {
            console.warn('Warning - echarts.min.js is not loaded.');
            return;
        }

        // Define element
        var pie_donut_element = document.getElementById('pie_donut');


        //
        // Charts configuration
        //

        if (pie_donut_element) {

            // Initialize chart
            var pie_donut = echarts.init(pie_donut_element);
            ShowLoading($('#pie_donut'));
            var Fromdate = $("#hfFromDate").val();
            var Todate = $("#hfToDate").val();
            var NotiId = $("#hfTypeId").val();
            $.ajax({
                type: "POST",
                url: '/Citizen/GetAllPendingComplaintByCategory',
                data: { ZoneId: $('#ddlCircle').find(":selected").attr('value'), WardId: $('#ddlWard').find(":selected").attr('value'), ComplaintTypeId: "1", Fromdate: Fromdate, Todate: Todate, NotiId: NotiId },
                success: function (data) {

                    var i;
                    var myJSON = JSON.parse(data);

                    var datatitle;
                    var arrval = [];
                    for (i = 0; i < myJSON.length; i++) {
                        if (i == 0) {
                            datatitle = myJSON[i].CategoryName;
                        }
                        else
                            datatitle += ',' + myJSON[i].CategoryName;

                        arrval.push({ value: myJSON[i].TotalPending, name: myJSON[i].CategoryName });
                    }


                    // Options
                    pie_donut.setOption({

                        // Colors
                        color: [
                            '#2ec7c9', '#d87a80', '#5ab1ef', '#ffb980', '#b6a2de',
                            '#8d98b3', '#e5cf0d', '#97b552', '#95706d', '#dc69aa',
                            '#07a2a4', '#9a7fd1', '#588dd5', '#f5994e', '#c05050',
                            '#59678c', '#c9ab00', '#7eb00a', '#6f5553', '#c14089'
                        ],

                        // Global text styles
                        textStyle: {
                            fontFamily: 'Roboto, Arial, Verdana, sans-serif',
                            fontSize: 13
                        },

                        // Add title
                        title: {
                            text: '',
                            subtext: '',
                            left: 'center',
                            textStyle: {
                                fontSize: 17,
                                fontWeight: 500
                            },
                            subtextStyle: {
                                fontSize: 10,
                                color: '#fff'
                            }
                        },

                        // Add tooltip
                        tooltip: {
                            trigger: 'item',
                            backgroundColor: 'rgba(0,0,0,0.75)',
                            padding: [10, 15],
                            textStyle: {
                                fontSize: 13,
                                fontFamily: 'Roboto, sans-serif'
                            },
                            formatter: "{a} <br/>{b}: {c} ({d}%)"
                        },

                        // Add legend
                        legend: {
                            orient: 'vertical',
                            top: 'center',
                            data: [datatitle],
                            itemHeight: 8,
                            itemWidth: 8

                        },

                        // Add series
                        series: [{
                            name: 'Pending Complaints Info',
                            type: 'pie',
                            radius: ['50%', '70%'],
                            center: ['50%', '57.5%'],
                            itemStyle: {
                                normal: {
                                    borderWidth: 2,
                                    borderColor: '#fff'
                                }
                            },
                            data: arrval
                        }]
                    });

                    HideLoading($('#pie_donut'));
                },
                error: function (result) {
                    HideLoading($('#pie_donut'));
                    ShowMessage('0', 'Something Went Wrong!');
                }
            });
            //

        }


        // Resize function
        var triggerChartResize = function () {
            pie_donut_element && pie_donut.resize();
        };

        // On sidebar width change
        var sidebarToggle = document.querySelector('.sidebar-control');
        sidebarToggle && sidebarToggle.addEventListener('click', triggerChartResize);

        // On window resize
        var resizeCharts;
        window.addEventListener('resize', function () {
            clearTimeout(resizeCharts);
            resizeCharts = setTimeout(function () {
                triggerChartResize();
            }, 200);
        });
    };


    //
    // Return objects assigned to module
    //

    return {
        init: function () {
            _scatterPieDonutDarkExample();
        }
    }
}();

var EchartsPieDonutDark1 = function () {


    //
    // Setup module components
    //

    // Basic donut chart
    var _scatterPieDonutDarkExample1 = function () {
        if (typeof echarts == 'undefined') {
            console.warn('Warning - echarts.min.js is not loaded.');
            return;
        }

        // Define element
        var pie_donut_element = document.getElementById('pie_donut1');


        if (pie_donut_element) {

            // Initialize chart
            var pie_donut = echarts.init(pie_donut_element);
            ShowLoading($('#pie_donut1'));
            var Fromdate = $("#hfFromDate").val();
            var Todate = $("#hfToDate").val();
            var NotiId = $("#hfTypeId").val();
            $.ajax({
                type: "POST",
                url: '/Citizen/GetAllPendingComplaintByCategory',
                data: { ZoneId: $('#ddlCircle').find(":selected").attr('value'), WardId: $('#ddlWard').find(":selected").attr('value'), ComplaintTypeId: "2", Fromdate: Fromdate, Todate: Todate, NotiId: NotiId },
                success: function (data) {

                    var i;
                    var myJSON = JSON.parse(data);

                    var datatitle;
                    var arrval = [];
                    for (i = 0; i < myJSON.length; i++) {
                        if (i == 0) {
                            datatitle = myJSON[i].CategoryName;
                        }
                        else
                            datatitle += ',' + myJSON[i].CategoryName;

                        arrval.push({ value: myJSON[i].TotalPending, name: myJSON[i].CategoryName });
                    }

                    // Options
                    pie_donut.setOption({

                        // Colors
                        color: [
                            '#2ec7c9', '#d87a80', '#5ab1ef', '#ffb980', '#b6a2de',
                            '#8d98b3', '#e5cf0d', '#97b552', '#95706d', '#dc69aa',
                            '#07a2a4', '#9a7fd1', '#588dd5', '#f5994e', '#c05050',
                            '#59678c', '#c9ab00', '#7eb00a', '#6f5553', '#c14089'
                        ],

                        // Global text styles
                        textStyle: {
                            fontFamily: 'Roboto, Arial, Verdana, sans-serif',
                            fontSize: 13
                        },

                        // Add title
                        title: {
                            text: '',
                            subtext: '',
                            left: 'center',
                            textStyle: {
                                fontSize: 17,
                                fontWeight: 500
                            },
                            subtextStyle: {
                                fontSize: 10,
                                color: '#fff'
                            }
                        },

                        // Add tooltip
                        tooltip: {
                            trigger: 'item',
                            backgroundColor: 'rgba(0,0,0,0.75)',
                            padding: [10, 15],
                            textStyle: {
                                fontSize: 13,
                                fontFamily: 'Roboto, sans-serif'
                            },
                            formatter: "{a} <br/>{b}: {c} ({d}%)"
                        },

                        // Add legend
                        legend: {
                            orient: 'vertical',
                            top: 'center',
                            data: [datatitle],
                            itemHeight: 8,
                            itemWidth: 8

                        },

                        // Add series
                        series: [{
                            name: 'Pending Services Info',
                            type: 'pie',
                            radius: ['50%', '70%'],
                            center: ['50%', '57.5%'],
                            itemStyle: {
                                normal: {
                                    borderWidth: 2,
                                    borderColor: '#fff'
                                }
                            },
                            data: arrval
                        }]
                    });

                    HideLoading($('#pie_donut1'));
                },
                error: function (result) {
                    HideLoading($('#pie_donut1'));
                    ShowMessage('0', 'Something Went Wrong!');
                }
            });
            //

        }


        // Resize function
        var triggerChartResize = function () {
            pie_donut_element && pie_donut.resize();
        };

        // On sidebar width change
        var sidebarToggle = document.querySelector('.sidebar-control');
        sidebarToggle && sidebarToggle.addEventListener('click', triggerChartResize);

        // On window resize
        var resizeCharts;
        window.addEventListener('resize', function () {
            clearTimeout(resizeCharts);
            resizeCharts = setTimeout(function () {
                triggerChartResize();
            }, 200);
        });
    };


    //
    // Return objects assigned to module
    //

    return {
        init: function () {
            _scatterPieDonutDarkExample1();
        }
    }
}();
var EchartsPieDonutDark2 = function () {


    //
    // Setup module components
    //

    // Basic donut chart
    var _scatterPieDonutDarkExample2 = function () {
        if (typeof echarts == 'undefined') {
            console.warn('Warning - echarts.min.js is not loaded.');
            return;
        }

        // Define element
        var pie_donut_element = document.getElementById('pie_donut2');


        if (pie_donut_element) {

            // Initialize chart
            var pie_donut = echarts.init(pie_donut_element);
            ShowLoading($('#pie_donut2'));
            var Fromdate = $("#hfFromDate").val();
            var Todate = $("#hfToDate").val();
            var NotiId = $("#hfTypeId").val();
            $.ajax({
                type: "POST",
                url: '/Citizen/GetAllComplaintByModes',
                data: { ZoneId: $('#ddlCircle').find(":selected").attr('value'), WardId: $('#ddlWard').find(":selected").attr('value'), ComplaintTypeId: "1", Fromdate: Fromdate, Todate: Todate, NotiId: NotiId },
                success: function (data) {

                    var i;
                    var myJSON = JSON.parse(data);

                    var datatitle;
                    var arrval = [];
                    for (i = 0; i < myJSON.length; i++) {
                        if (i == 0) {
                            datatitle = myJSON[i].ModeOfReporting;
                        }
                        else
                            datatitle += ',' + myJSON[i].ModeOfReporting;

                        arrval.push({ value: myJSON[i].TotalCount, name: myJSON[i].ModeOfReporting });
                    }

                    // Options
                    pie_donut.setOption({

                        // Colors
                        color: [
                            '#2ec7c9', '#d87a80', '#5ab1ef', '#ffb980', '#b6a2de',
                            '#8d98b3', '#e5cf0d', '#97b552', '#95706d', '#dc69aa',
                            '#07a2a4', '#9a7fd1', '#588dd5', '#f5994e', '#c05050',
                            '#59678c', '#c9ab00', '#7eb00a', '#6f5553', '#c14089'
                        ],

                        // Global text styles
                        textStyle: {
                            fontFamily: 'Roboto, Arial, Verdana, sans-serif',
                            fontSize: 13
                        },

                        // Add title
                        title: {
                            text: '',
                            subtext: '',
                            left: 'center',
                            textStyle: {
                                fontSize: 17,
                                fontWeight: 500
                            },
                            subtextStyle: {
                                fontSize: 10,
                                color: '#fff'
                            }
                        },

                        // Add tooltip
                        tooltip: {
                            trigger: 'item',
                            backgroundColor: 'rgba(0,0,0,0.75)',
                            padding: [10, 15],
                            textStyle: {
                                fontSize: 13,
                                fontFamily: 'Roboto, sans-serif'
                            },
                            formatter: "{a} <br/>{b}: {c} ({d}%)"
                        },

                        // Add legend
                        legend: {
                            orient: 'vertical',
                            top: 'center',
                            data: [datatitle],
                            itemHeight: 8,
                            itemWidth: 8

                        },

                        // Add series
                        series: [{
                            name: 'Modes Of Complaints Info',
                            type: 'pie',
                            radius: ['50%', '70%'],
                            center: ['50%', '57.5%'],
                            itemStyle: {
                                normal: {
                                    borderWidth: 2,
                                    borderColor: '#fff'
                                }
                            },
                            data: arrval
                        }]
                    });

                    HideLoading($('#pie_donut2'));
                },
                error: function (result) {
                    HideLoading($('#pie_donut2'));
                    ShowMessage('0', 'Something Went Wrong!');
                }
            });
            //

        }


        // Resize function
        var triggerChartResize = function () {
            pie_donut_element && pie_donut.resize();
        };

        // On sidebar width change
        var sidebarToggle = document.querySelector('.sidebar-control');
        sidebarToggle && sidebarToggle.addEventListener('click', triggerChartResize);

        // On window resize
        var resizeCharts;
        window.addEventListener('resize', function () {
            clearTimeout(resizeCharts);
            resizeCharts = setTimeout(function () {
                triggerChartResize();
            }, 200);
        });
    };


    //
    // Return objects assigned to module
    //

    return {
        init: function () {
            _scatterPieDonutDarkExample2();
        }
    }
}();

var EchartsPieDonutDark3 = function ()   {


    //
    // Setup module components
    //

    // Basic donut chart
    var _scatterPieDonutDarkExample1 = function () {
        if (typeof echarts == 'undefined') {
            console.warn('Warning - echarts.min.js is not loaded.');
            return;
        }

        // Define element
        var pie_donut_element = document.getElementById('pie_donut3');


        if (pie_donut_element) {

            // Initialize chart
            var pie_donut = echarts.init(pie_donut_element);
            ShowLoading($('#pie_donut3'));
            var Fromdate = $("#hfFromDate").val();
            var Todate = $("#hfToDate").val();
            var NotiId = $("#hfTypeId").val();
            $.ajax({
                type: "POST",
                url: '/Citizen/GetOverAllComplaintByCategory',
                data: { ZoneId: $('#ddlCircle').find(":selected").attr('value'), WardId: $('#ddlWard').find(":selected").attr('value'), ComplaintTypeId: "1", Fromdate: Fromdate, Todate: Todate, NotiId: NotiId },
                success: function (data) {

                    var i;
                    var myJSON = JSON.parse(data);

                    var datatitle;
                    var arrval = [];
                    for (i = 0; i < myJSON.length; i++) {
                        if (i == 0) {
                            datatitle = myJSON[i].CategoryName;
                        }
                        else
                            datatitle += ',' + myJSON[i].CategoryName;

                        arrval.push({ value: myJSON[i].TotalComplaints, name: myJSON[i].CategoryName });
                    }

                    // Options
                    pie_donut.setOption({

                        // Colors
                        color: [
                            '#2ec7c9', '#d87a80', '#5ab1ef', '#ffb980', '#b6a2de',
                            '#8d98b3', '#e5cf0d', '#97b552', '#95706d', '#dc69aa',
                            '#07a2a4', '#9a7fd1', '#588dd5', '#f5994e', '#c05050',
                            '#59678c', '#c9ab00', '#7eb00a', '#6f5553', '#c14089'
                        ],

                        // Global text styles
                        textStyle: {
                            fontFamily: 'Roboto, Arial, Verdana, sans-serif',
                            fontSize: 13
                        },

                        // Add title
                        title: {
                            text: '',
                            subtext: '',
                            left: 'center',
                            textStyle: {
                                fontSize: 17,
                                fontWeight: 500
                            },
                            subtextStyle: {
                                fontSize: 10,
                                color: '#fff'
                            }
                        },

                        // Add tooltip
                        tooltip: {
                            trigger: 'item',
                            backgroundColor: 'rgba(0,0,0,0.75)',
                            padding: [10, 15],
                            textStyle: {
                                fontSize: 13,
                                fontFamily: 'Roboto, sans-serif'
                            },
                            formatter: "{a} <br/>{b}: {c} ({d}%)"
                        },

                        // Add legend
                        legend: {
                            orient: 'vertical',
                            top: 'center',
                            data: [datatitle],
                            itemHeight: 8,
                            itemWidth: 8

                        },

                        // Add series
                        series: [{
                            name: 'OverAll Complaint Info',
                            type: 'pie',
                            radius: ['50%', '70%'],
                            center: ['50%', '57.5%'],
                            itemStyle: {
                                normal: {
                                    borderWidth: 2,
                                    borderColor: '#fff'
                                }
                            },
                            data: arrval
                        }]
                    });

                    HideLoading($('#pie_donut3'));
                },
                error: function (result) {
                    HideLoading($('#pie_donut3'));
                    ShowMessage('0', 'Something Went Wrong!');
                }
            });
            //

        }


        // Resize function
        var triggerChartResize = function () {
            pie_donut_element && pie_donut.resize();
        };

        // On sidebar width change
        var sidebarToggle = document.querySelector('.sidebar-control');
        sidebarToggle && sidebarToggle.addEventListener('click', triggerChartResize);

        // On window resize
        var resizeCharts;
        window.addEventListener('resize', function () {
            clearTimeout(resizeCharts);
            resizeCharts = setTimeout(function () {
                triggerChartResize();
            }, 200);
        });
    };


    //
    // Return objects assigned to module
    //

    return {
        init: function () {
            _scatterPieDonutDarkExample1();
        }
    }
}();

var EchartsColumnsBasicDark = function () {



    //
    // Setup module components
    //

    // Basic column chart
    var _columnsBasicDarkExample = function () {

        if (typeof echarts == 'undefined') {
            console.warn('Warning - echarts.min.js is not loaded.');
            return;
        }


        // Define element
        var columns_basic_element = document.getElementById('columns_basic');


        //
        // Charts configuration
        //

        if (columns_basic_element) {
            // Initialize chart
            var columns_basic = echarts.init(columns_basic_element);
            ShowLoading($('#columns_basic'));
            var Fromdate = $("#hfFromDate").val();
            var Todate = $("#hfToDate").val();
            var NotiId = $("#hfTypeId").val();
            $.ajax({
                type: "POST",
                // contentType: "application/json; charset=utf-8",
                url: '/Citizen/GetAllPendingComplaintByWard',
                data: { ZoneId: $('#ddlCircle').find(":selected").attr('value'), WardId: $('#ddlWard').find(":selected").attr('value'), ComplaintTypeId: "1", Fromdate: Fromdate, Todate: Todate, NotiId: NotiId },
                //  dataType: "json",
                success: function (data) {
                    var myJSON = JSON.parse(data);

                    var TotalAssetarr = [];
                    var AssetNamearr = [];

                    for (i = 0; i < myJSON.length; i++) {
                        TotalAssetarr.push(myJSON[i].TotalPending);

                        AssetNamearr.push(myJSON[i].WardNo);
                    }

                    // Options
                    columns_basic.setOption({

                        // Define colors
                        color: ['#00BCD4', '#2ec7c9', '#d87a80', '#ffb980', '#d87a80'],

                        // Global text styles
                        textStyle: {
                            fontFamily: 'Roboto, Arial, Verdana, sans-serif',
                            fontSize: 13
                        },

                        // Chart animation duration
                        animationDuration: 750,

                        // Setup grid
                        grid: {
                            left: 0,
                            right: 40,
                            top: 35,
                            bottom: 0,
                            containLabel: true
                        },

                        // Add legend
                        legend: {
                            data: ['Overall Complaints'],
                            itemHeight: 8,
                            itemGap: 20,
                            textStyle: {
                                padding: [0, 5]

                            }
                        },

                        // Add tooltip
                        tooltip: {
                            trigger: 'axis',
                            backgroundColor: 'rgba(0,0,0,0.75)',
                            padding: [10, 15],
                            textStyle: {
                                fontSize: 13,
                                fontFamily: 'Roboto, sans-serif'
                            }
                        },

                        // Horizontal axis
                        xAxis: [{
                            type: 'category',
                            data: AssetNamearr,//['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                            axisLabel: {
                                color: '#333',
                                rotate: 70,
                            },
                            axisLine: {
                                lineStyle: {
                                    color: '#999'
                                }
                            },
                            splitLine: {
                                show: true,
                                lineStyle: {
                                    color: '#eee',
                                    type: 'dashed'
                                }
                            }
                        }],

                        // Vertical axis
                        yAxis: [{
                            type: 'value',
                            axisLabel: {
                                color: '#333'
                            },
                            axisLine: {
                                lineStyle: {
                                    color: '#999'
                                }
                            },
                            splitLine: {
                                lineStyle: {
                                    color: ['#eee']
                                }
                            },
                            splitArea: {
                                show: true,
                                areaStyle: {
                                    color: ['rgba(250,250,250,0.1)', 'rgba(0,0,0,0.01)']
                                }
                            }
                        }],



                        // Add series
                        series: [
                            {
                                name: 'Overall Complaints',
                                type: 'bar',
                                data: TotalAssetarr,//[2.0, 4.9, 7.0, 23.2, 25.6, 76.7, 135.6, 162.2, 32.6, 20.0, 6.4, 3.3],
                                itemStyle: {
                                    normal: {
                                        label: {
                                            show: true,
                                            position: 'top',
                                            textStyle: {
                                                fontWeight: 500
                                            }
                                        }
                                    }
                                }
                            }
                        ]
                    });
                    HideLoading($('#columns_basic'));
                },
                error: function (result) {
                    HideLoading($('#columns_basic'));
                    ShowMessage('0', 'Something Went Wrong!');
                }
            });


        }


        //
        // Resize charts
        //

        // Resize function
        var triggerChartResize = function () {
            columns_basic_element && columns_basic.resize();
        };

        // On sidebar width change
        var sidebarToggle = document.querySelector('.sidebar-control');
        sidebarToggle && sidebarToggle.addEventListener('click', triggerChartResize);

        // On window resize
        var resizeCharts;
        window.addEventListener('resize', function () {
            clearTimeout(resizeCharts);
            resizeCharts = setTimeout(function () {
                triggerChartResize();
            }, 200);
        });
    };


    //
    // Return objects assigned to module
    //

    return {
        init: function () {

            _columnsBasicDarkExample();
        }
    }
}();

var EchartsColumnsBasicDark1 = function () {



    //
    // Setup module components
    //

    // Basic column chart
    var _columnsBasicDarkExample1 = function () {

        if (typeof echarts == 'undefined') {
            console.warn('Warning - echarts.min.js is not loaded.');
            return;
        }


        // Define element
        var columns_basic_element = document.getElementById('columns_basic1');


        //
        // Charts configuration
        //

        if (columns_basic_element) {
            // Initialize chart
            var columns_basic = echarts.init(columns_basic_element);
            ShowLoading($('#columns_basic1'));
            var Fromdate = $("#hfFromDate").val();
            var Todate = $("#hfToDate").val();
            var NotiId = $("#hfTypeId").val();
            $.ajax({
                type: "POST",
                // contentType: "application/json; charset=utf-8",
                url: '/Citizen/GetAllPendingComplaintByWard',
                data: { ZoneId: $('#ddlCircle').find(":selected").attr('value'), WardId: $('#ddlWard').find(":selected").attr('value'), ComplaintTypeId: "2", Fromdate: Fromdate, Todate: Todate, NotiId: NotiId },
                //  dataType: "json",
                success: function (data) {
                    var myJSON = JSON.parse(data);

                    var TotalAssetarr = [];
                    var AssetNamearr = [];

                    for (i = 0; i < myJSON.length; i++) {
                        TotalAssetarr.push(myJSON[i].TotalPending);

                        AssetNamearr.push(myJSON[i].WardNo);
                    }

                    // Options
                    columns_basic.setOption({

                        // Define colors
                        color: ['#00BCD4', '#2ec7c9', '#d87a80', '#ffb980', '#d87a80'],

                        // Global text styles
                        textStyle: {
                            fontFamily: 'Roboto, Arial, Verdana, sans-serif',
                            fontSize: 13
                        },

                        // Chart animation duration
                        animationDuration: 750,

                        // Setup grid
                        grid: {
                            left: 0,
                            right: 40,
                            top: 35,
                            bottom: 0,
                            containLabel: true
                        },

                        // Add legend
                        legend: {
                            data: ['Overall Services'],
                            itemHeight: 8,
                            itemGap: 20,
                            textStyle: {
                                padding: [0, 5]

                            }
                        },

                        // Add tooltip
                        tooltip: {
                            trigger: 'axis',
                            backgroundColor: 'rgba(0,0,0,0.75)',
                            padding: [10, 15],
                            textStyle: {
                                fontSize: 13,
                                fontFamily: 'Roboto, sans-serif'
                            }
                        },

                        // Horizontal axis
                        xAxis: [{
                            type: 'category',
                            data: AssetNamearr,//['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                            axisLabel: {
                                color: '#333',
                                rotate: 70,
                            },
                            axisLine: {
                                lineStyle: {
                                    color: '#999'
                                }
                            },
                            splitLine: {
                                show: true,
                                lineStyle: {
                                    color: '#eee',
                                    type: 'dashed'
                                }
                            }
                        }],

                        // Vertical axis
                        yAxis: [{
                            type: 'value',
                            axisLabel: {
                                color: '#333'
                            },
                            axisLine: {
                                lineStyle: {
                                    color: '#999'
                                }
                            },
                            splitLine: {
                                lineStyle: {
                                    color: ['#eee']
                                }
                            },
                            splitArea: {
                                show: true,
                                areaStyle: {
                                    color: ['rgba(250,250,250,0.1)', 'rgba(0,0,0,0.01)']
                                }
                            }
                        }],



                        // Add series
                        series: [
                            {
                                name: 'Overall Services',
                                type: 'bar',
                                data: TotalAssetarr,//[2.0, 4.9, 7.0, 23.2, 25.6, 76.7, 135.6, 162.2, 32.6, 20.0, 6.4, 3.3],
                                itemStyle: {
                                    normal: {
                                        label: {
                                            show: true,
                                            position: 'top',
                                            textStyle: {
                                                fontWeight: 500
                                            }
                                        }
                                    }
                                }
                            }
                        ]
                    });
                    HideLoading($('#columns_basic1'));
                },
                error: function (result) {
                    HideLoading($('#columns_basic1'));
                    ShowMessage('0', 'Something Went Wrong!');
                }
            });


        }


        //
        // Resize charts
        //

        // Resize function
        var triggerChartResize = function () {
            columns_basic_element && columns_basic.resize();
        };

        // On sidebar width change
        var sidebarToggle = document.querySelector('.sidebar-control');
        sidebarToggle && sidebarToggle.addEventListener('click', triggerChartResize);

        // On window resize
        var resizeCharts;
        window.addEventListener('resize', function () {
            clearTimeout(resizeCharts);
            resizeCharts = setTimeout(function () {
                triggerChartResize();
            }, 200);
        });
    };


    //
    // Return objects assigned to module
    //

    return {
        init: function () {

            _columnsBasicDarkExample1();
        }
    }
}();

document.addEventListener('DOMContentLoaded', function () {
    
    AllClickFunc();
    GetAllCircle();
    CallAllFunc();
});
function CallAllFunc() {
    SetAllNotification();
    
    EchartsPieDonutDark.init();
    EchartsPieDonutDark1.init();
    EchartsPieDonutDark2.init();
    EchartsPieDonutDark3.init();
    EchartsColumnsBasicDark.init();
    EchartsColumnsBasicDark1.init();

    //EchartsPieDonutDarkIE.init();
    //EchartsColumnsBasicDarkIE.init();
    //  SetDataOnTable();

}

function SetDataOnTable() {

    ShowLoading($('#dvContent'));
    $.ajax({
        type: "POST",
        url: '/Citizen/GetLatestCitizenComplaint',
        data: '{}',
        success: function (data) {

            var myJSON = JSON.parse(data);
            $('#lstTable tbody').empty();

            var count = myJSON.Table.length;
            var initialrows = '<tr class="table-active table-border-double"><td colspan = "3" > Pending Complaints</td><td class="text-right"><span class="badge bg-danger badge-pill">' + count + '</span></td></tr >';
            $('#lstTable tbody').append(initialrows);

            if (count == 0)
                $('#lstTable tbody').append('<tr><td class="text-center">No Record Found</td></tr>');

            $.each(myJSON.Table, function (i, item) {

                var rows = '<tr>' +
                    '<td class="text-center">' +
                    '<h6 class="mb-0">' + item.CreatedOn + '</h6>' +
                    '<div class="font-size-sm text-muted line-height-1"></div>' +
                    '</td>' +
                    '<td>' +
                    '<div class="d-flex align-items-center">' +
                    '<div class="mr-3">' +
                    '<a href="javascript:void(0);" class="btn bg-pink-400 rounded-round btn-icon btn-sm">' +
                    '<span class="letter-icon"></span>' +
                    '</a>' +
                    '</div>' +
                    '<div>' +
                    '<a href="javascript:void(0);" class="text-default font-weight-semibold letter-icon-title">' + item.ComplaintCode + '</a>' +
                    '<div class="text-muted font-size-sm"><span class="badge badge-mark border-danger mr-1"></span> ' + item.Status + '</div>' +
                    '</div>' +
                    '</div>' +
                    '</td>' +
                    '<td>' +
                    '<a href="javascript:void(0);" class="text-default">' +
                    '<div class="font-weight-semibold">' + item.Complaint + '</div>' +
                    '<span class="text-muted">' + item.CategoryName + '</span>' +
                    '</a>' +
                    '</td>' +
                    '</tr>';


                $('#lstTable tbody').append(rows);
            });

            var closedcount = myJSON.Table1.length;
            var initialclosedrows = '<tr class="table-active table-border-double"><td colspan = "3" > Closed Complaints</td><td class="text-right"><span class="badge bg-success badge-pill">' + closedcount + '</span></td></tr >';
            $('#lstTable tbody').append(initialclosedrows);

            if (closedcount == 0)
                $('#lstTable tbody').append('<tr><td class="text-center">No Record Found</td></tr>');
            $.each(myJSON.Table1, function (i, item) {

                var rows = '<tr>' +
                    '<td class="text-center">' +
                    '<h6 class="mb-0">' + item.CreatedOn + '</h6>' +
                    '<div class="font-size-sm text-muted line-height-1"></div>' +
                    '</td>' +
                    '<td>' +
                    '<div class="d-flex align-items-center">' +
                    '<div class="mr-3">' +
                    '<a href="#" class="btn bg-teal-400 rounded-round btn-icon btn-sm">' +
                    '<span class="letter-icon"></span>' +
                    '</a>' +
                    '</div>' +
                    '<div>' +
                    '<a href="#" class="text-default font-weight-semibold letter-icon-title">' + item.ComplaintCode + '</a>' +
                    '<div class="text-muted font-size-sm"><span class="badge badge-mark border-success mr-1"></span> ' + item.Status + '</div>' +
                    '</div>' +
                    '</div>' +
                    '</td>' +
                    '<td>' +
                    '<a href="#" class="text-default">' +
                    '<div class="font-weight-semibold">' + item.Complaint + '</div>' +
                    '<span class="text-muted">' + item.CategoryName + '</span>' +
                    '</a>' +
                    '</td>' +
                    '</tr>';

                $('#lstTable tbody').append(rows);
            });
            HideLoading($('#dvContent'));
        },
        error: function (result) {
            HideLoading($('#dvContent'));
        }
    });
}

function GetAllCircle() {
    // var selected_val = $('#ddlCircle').find(":selected").attr('value');
    $('#ddlCircle').html('');

    $.ajax({
        type: "post",
        // url: "/SWMMaster/GetAllCircleByUser",
        url: "/SWMMaster/GetAllZoneByUser",
        data: '{}',
        success: function (data) {
            var myJSON = JSON.parse(data);
            var Resource = "<select id='ddlCircle'>";
            Resource = Resource + '<option value="0">ALL ZONE</option>';
            for (var i = 0; i < myJSON.length; i++) {
                Resource = Resource + '<option value=' + myJSON[i].ZoneId + '>' + myJSON[i].ZoneNo + '</option>';
            }
            Resource = Resource + '</select>';
            $('#ddlCircle').html(Resource);
        }
    });
}
function GetAllWard() {
    var selected_val = $('#ddlCircle').find(":selected").attr('value');
    $('#ddlWard').html('');

    $.ajax({
        type: "post",
        //url: "/SWMMaster/GetAllWardByUser",
        url: "/SWMMaster/GetAllWardByUserAndZone",
        data: { CircleId: selected_val },
        success: function (data) {
            var myJSON = JSON.parse(data);
            var Resource = "<select id='ddlWard'>";
            Resource = Resource + '<option value="0">WARD</option>';
            for (var i = 0; i < myJSON.length; i++) {
                Resource = Resource + '<option value=' + myJSON[i].WardId + '>' + myJSON[i].WardNo + '</option>';
            }
            Resource = Resource + '</select>';
            $('#ddlWard').html(Resource);
        }
    });
}
function SetAllNotification() {

    var Fromdate = $("#hfFromDate").val();
    var Todate = $("#hfToDate").val();
    var NotiId = $("#hfTypeId").val();
    $.ajax({
        type: "POST",
        url: '/Citizen/GetAllNotification',
        data: { ZoneId: $('#ddlCircle').find(":selected").attr('value'), WardId: $('#ddlWard').find(":selected").attr('value'), Fromdate: Fromdate, Todate: Todate, NotiId: NotiId },
        success: function (data) {

            var myJSON = JSON.parse(data);

            $("#h2TotalComplaint").html(myJSON.TotalComplaint);
            $("#h2PendingComplaint").html(myJSON.PendingComplaint);
            $("#h2ClosedComplaint").html(myJSON.ClosedComplaint);

            $("#h2TotalService").html(myJSON.TotalService);
            $("#h2ClosedService").html(myJSON.ClosedService);
            $("#h2PendingService").html(myJSON.PendingService);
            $("#h2TotalFeedBack").html(myJSON.TotalFeedBack);

            $("#h5BreachTotalComplaint").html(myJSON.TotalBreachComplaint);
            $("#h5NonBreachTotalComplaint").html(myJSON.TotalNonBreachComplaint);
            $("#h5TotalBreachClosedComplaint").html(myJSON.TotalBreachClosedComplaint);
            $("#h5ComplaintCompliancePerc").html(myJSON.ComplaintCompliancePerc);
            $("#h5InProgressPendingComplaint").html(myJSON.TotalInProgressPendingComplaint);
            $("#h5InHoldPendingComplaint").html(myJSON.TotalInHoldPendingComplaint);

            $("#h5BreachTotalService").html(myJSON.TotalBreachService);
            $("#h5NonBreachTotalService").html(myJSON.TotalNonBreachService);
            $("#h5TotalBreachClosedService").html(myJSON.TotalBreachClosedService);
            $("#h5ServiceComplaincePerc").html(myJSON.ServiceComplaincePerc);
            $("#h5InProgressPendingService").html(myJSON.TotalInProgressPendingService);
            $("#h5InHoldPendingService").html(myJSON.TotalInHoldPendingService);

            $("#h2TotalExcellent").html(myJSON.TotalExcelletFeedBack);
            $("#h2TotalSatisfied").html(myJSON.TotalSatisfiedFeedBack);
            $("#h2TotalNotSatisfied").html(myJSON.TotalNotSatisfiedFeedBack);
            $("#h2TotalPoor").html(myJSON.TotalPoorFeedBack);
        }
    });
}

function AllClickFunc() {
    $('#dvTotalComplaint').click(function (e) {
        var Zid = $('#ddlCircle').find(":selected").attr('value');
        var wid = $('#ddlWard').find(":selected").attr('value');
        var CatId = '0';

        var IsSlaBreach = '-1';
        var Status = '0';
        var Name = 'All Citizen Complaint';
        var NotiId = $("#hfTypeId").val();
        var FromDate = $("#hfFromDate").val();
        var ToDate = $("#hfToDate").val();
        
        window.open('/Citizen/AllComplaintNoti?TId=All&Zid=' + Zid + "&wid=" + wid + "&CatId=" + CatId + "&Name=" + Name + "&IsSlaBreach=" + IsSlaBreach + "&Status=" + Status + "&FromDate=" + FromDate + "&ToDate=" + ToDate + "&NotiId=" + NotiId, "_blank");
    });
    $('#dvClosedComplaints').click(function (e) {
        var Zid = $('#ddlCircle').find(":selected").attr('value');
        var wid = $('#ddlWard').find(":selected").attr('value');
        var CatId = '0';
        var IsSlaBreach = '-1';
        var Status = '0';
        var Name = 'All Closed Citizen Complaint';
        var NotiId = $("#hfTypeId").val();
        var FromDate = $("#hfFromDate").val();
        var ToDate = $("#hfToDate").val();

        window.open('/Citizen/AllComplaintNoti?TId=1&Zid=' + Zid + "&wid=" + wid + "&CatId=" + CatId + "&Name=" + Name + "&IsSlaBreach=" + IsSlaBreach + "&Status=" + Status + "&FromDate=" + FromDate + "&ToDate=" + ToDate + "&NotiId=" + NotiId, "_blank");
        //window.open('/Citizen/AllComplaint?TId=1&Zid=' + Zid + "&wid=" + wid + "&CatId=" + CatId + "&Name=" + Name + "&IsSlaBreach=" + IsSlaBreach + "&Status=" + Status, "_blank");
    });
    $('#dvPendingComplaint').click(function (e) {
        var Zid = $('#ddlCircle').find(":selected").attr('value');
        var wid = $('#ddlWard').find(":selected").attr('value');
        var CatId = '0';
        var Status = '0';
        var IsSlaBreach = '-1';
        var Name = 'All Pending Citizen Complaint';
        var NotiId = $("#hfTypeId").val();
        var FromDate = $("#hfFromDate").val();
        var ToDate = $("#hfToDate").val();
        window.open('/Citizen/AllComplaintNoti?TId=0&Zid=' + Zid + "&wid=" + wid + "&CatId=" + CatId + "&Name=" + Name + "&IsSlaBreach=" + IsSlaBreach + "&Status=" + Status + "&FromDate=" + FromDate + "&ToDate=" + ToDate + "&NotiId=" + NotiId, "_blank");
    });

    $('#dvBreachTotalComplaint').click(function (e) {
        var Zid = $('#ddlCircle').find(":selected").attr('value');
        var wid = $('#ddlWard').find(":selected").attr('value');
        var CatId = '0';
        var IsSlaBreach = '1';
        var Status = '0';
        var Name = 'All Breached Citizen Complaint';
        var NotiId = $("#hfTypeId").val();
        var FromDate = $("#hfFromDate").val();
        var ToDate = $("#ToDate").val();
        window.open('/Citizen/AllComplaintNoti?TId=All&Zid=' + Zid + "&wid=" + wid + "&CatId=" + CatId + "&Name=" + Name + "&IsSlaBreach=" + IsSlaBreach + "&Status=" + Status + "&FromDate=" + FromDate + "&ToDate=" + ToDate + "&NotiId=" + NotiId, "_blank");
    });
    $('#dvNonBreachTotalComplaint').click(function (e) {
        var Zid = $('#ddlCircle').find(":selected").attr('value');
        var wid = $('#ddlWard').find(":selected").attr('value');
        var CatId = '0';
        var Status = '0';
        var IsSlaBreach = '0';
        var Name = 'All SLA Breached Citizen Complaint';
        var NotiId = $("#hfTypeId").val();
        var FromDate = $("#hfFromDate").val();
        var ToDate = $("#ToDate").val();
        window.open('/Citizen/AllComplaintNoti?TId=All&Zid=' + Zid + "&wid=" + wid + "&CatId=" + CatId + "&Name=" + Name + "&IsSlaBreach=" + IsSlaBreach + "&Status=" + Status + "&FromDate=" + FromDate + "&ToDate=" + ToDate + "&NotiId=" + NotiId, "_blank");
    });
    $('#dvTotalBreachClosedComplaint').click(function (e) {
        var Zid = $('#ddlCircle').find(":selected").attr('value');
        var wid = $('#ddlWard').find(":selected").attr('value');
        var CatId = '0';
        var Status = '6';
        var IsSlaBreach = '1';
        var Name = 'All SLA Breached Closed Citizen Complaint';
        var NotiId = $("#hfTypeId").val();
        var FromDate = $("#hfFromDate").val();
        var ToDate = $("#ToDate").val();
        window.open('/Citizen/AllComplaintNoti?TId=All&Zid=' + Zid + "&wid=" + wid + "&CatId=" + CatId + "&Name=" + Name + "&IsSlaBreach=" + IsSlaBreach + "&Status=" + Status + "&FromDate=" + FromDate + "&ToDate=" + ToDate + "&NotiId=" + NotiId, "_blank");
    });
    $('#dvComplaintCompliancePerc').click(function (e) {
        var Zid = $('#ddlCircle').find(":selected").attr('value');
        var wid = $('#ddlWard').find(":selected").attr('value');
        var CatId = '0';
        var Status = '6';
        var IsSlaBreach = '0';
        var Name = 'All SLA Non-Breached Closed Citizen Complaint';
        var NotiId = $("#hfTypeId").val();
        var FromDate = $("#hfFromDate").val();
        var ToDate = $("#ToDate").val();
        window.open('/Citizen/AllComplaintNoti?TId=All&Zid=' + Zid + "&wid=" + wid + "&CatId=" + CatId + "&Name=" + Name + "&IsSlaBreach=" + IsSlaBreach + "&Status=" + Status + "&FromDate=" + FromDate + "&ToDate=" + ToDate + "&NotiId=" + NotiId, "_blank");
    });
    $('#dvInProgressPendingComplaint').click(function (e) {
        var Zid = $('#ddlCircle').find(":selected").attr('value');
        var wid = $('#ddlWard').find(":selected").attr('value');
        var CatId = '0';
        var Status = '3';
        var IsSlaBreach = '0';
        var Name = 'All  Work In Progress Citizen Complaint';
        var NotiId = $("#hfTypeId").val();
        var FromDate = $("#hfFromDate").val();
        var ToDate = $("#ToDate").val();
        window.open('/Citizen/AllComplaintNoti?TId=All&Zid=' + Zid + "&wid=" + wid + "&CatId=" + CatId + "&Name=" + Name + "&IsSlaBreach=" + IsSlaBreach + "&Status=" + Status + "&FromDate=" + FromDate + "&ToDate=" + ToDate + "&NotiId=" + NotiId, "_blank");
    });
    $('#dvInHoldPendingComplaint').click(function (e) {
        var Zid = $('#ddlCircle').find(":selected").attr('value');
        var wid = $('#ddlWard').find(":selected").attr('value');
        var CatId = '0';
        var Status = '4';
        var IsSlaBreach = '0';
        var Name = 'All  On Hold Citizen Complaint';
        var NotiId = $("#hfTypeId").val();
        var FromDate = $("#hfFromDate").val();
        var ToDate = $("#ToDate").val();
        window.open('/Citizen/AllComplaintNoti?TId=All&Zid=' + Zid + "&wid=" + wid + "&CatId=" + CatId + "&Name=" + Name + "&IsSlaBreach=" + IsSlaBreach + "&Status=" + Status + "&FromDate=" + FromDate + "&ToDate=" + ToDate + "&NotiId=" + NotiId, "_blank");
    });


    $('#dvTotalService').click(function (e) {
        var Zid = $('#ddlCircle').find(":selected").attr('value');
        var wid = $('#ddlWard').find(":selected").attr('value');
        var CatId = '0';
        var Status = '0';
        var IsSlaBreach = '-1';
        var Name = 'All Citizen Services';
        var NotiId = $("#hfTypeId").val();
        var FromDate = $("#hfFromDate").val();
        var ToDate = $("#ToDate").val();
        window.open('/Citizen/AllServiceInfo?TId=All&Zid=' + Zid + "&wid=" + wid + "&CatId=" + CatId + "&Name=" + Name + "&IsSlaBreach=" + IsSlaBreach + "&Status=" + Status + "&FromDate=" + FromDate + "&ToDate=" + ToDate + "&NotiId=" + NotiId, "_blank");
    });
    $('#dvClosedServices').click(function (e) {
        var Zid = $('#ddlCircle').find(":selected").attr('value');
        var wid = $('#ddlWard').find(":selected").attr('value');
        var CatId = '0';
        var Status = '0';
        var IsSlaBreach = '-1';
        var Name = 'All Closed Citizen Services';
        var NotiId = $("#hfTypeId").val();
        var FromDate = $("#hfFromDate").val();
        var ToDate = $("#ToDate").val();
        window.open('/Citizen/AllServiceInfo?TId=1&Zid=' + Zid + "&wid=" + wid + "&CatId=" + CatId + "&Name=" + Name + "&IsSlaBreach=" + IsSlaBreach + "&Status=" + Status + "&FromDate=" + FromDate + "&ToDate=" + ToDate + "&NotiId=" + NotiId, "_blank");
    });
    $('#dvPendingService').click(function (e) {
        var Zid = $('#ddlCircle').find(":selected").attr('value');
        var wid = $('#ddlWard').find(":selected").attr('value');
        var CatId = '0';
        var IsSlaBreach = '-1';
        var Status = '0';
        var Name = 'All Pending Citizen Services';
        var NotiId = $("#hfTypeId").val();
        var FromDate = $("#hfFromDate").val();
        var ToDate = $("#ToDate").val();
        window.open('/Citizen/AllServiceInfo?TId=0&Zid=' + Zid + "&wid=" + wid + "&CatId=" + CatId + "&Name=" + Name + "&IsSlaBreach=" + IsSlaBreach + "&Status=" + Status + "&FromDate=" + FromDate + "&ToDate=" + ToDate + "&NotiId=" + NotiId, "_blank");
    });

    $('#dvBreachTotalService').click(function (e) {
        var Zid = $('#ddlCircle').find(":selected").attr('value');
        var wid = $('#ddlWard').find(":selected").attr('value');
        var CatId = '0';
        var IsSlaBreach = '1';
        var Status = '0';
        var Name = 'All Breached Citizen Services';
        var NotiId = $("#hfTypeId").val();
        var FromDate = $("#hfFromDate").val();
        var ToDate = $("#ToDate").val();
        window.open('/Citizen/AllServiceInfo?TId=All&Zid=' + Zid + "&wid=" + wid + "&CatId=" + CatId + "&Name=" + Name + "&IsSlaBreach=" + IsSlaBreach + "&Status=" + Status + "&FromDate=" + FromDate + "&ToDate=" + ToDate + "&NotiId=" + NotiId, "_blank");
    });
    $('#dvNonBreachTotalService').click(function (e) {
        var Zid = $('#ddlCircle').find(":selected").attr('value');
        var wid = $('#ddlWard').find(":selected").attr('value');
        var CatId = '0';
        var Status = '0';
        var IsSlaBreach = '0';
        var Name = 'All SLA Breached Citizen Services';
        var NotiId = $("#hfTypeId").val();
        var FromDate = $("#hfFromDate").val();
        var ToDate = $("#ToDate").val();
        window.open('/Citizen/AllServiceInfo?TId=All&Zid=' + Zid + "&wid=" + wid + "&CatId=" + CatId + "&Name=" + Name + "&IsSlaBreach=" + IsSlaBreach + "&Status=" + Status + "&FromDate=" + FromDate + "&ToDate=" + ToDate + "&NotiId=" + NotiId, "_blank");
    });
    $('#dvTotalBreachClosedService').click(function (e) {
        var Zid = $('#ddlCircle').find(":selected").attr('value');
        var wid = $('#ddlWard').find(":selected").attr('value');
        var CatId = '0';
        var Status = '6';
        var IsSlaBreach = '1';
        var Name = 'All SLA Breached Closed Citizen Services';
        var NotiId = $("#hfTypeId").val();
        var FromDate = $("#hfFromDate").val();
        var ToDate = $("#ToDate").val();
        window.open('/Citizen/AllServiceInfo?TId=All&Zid=' + Zid + "&wid=" + wid + "&CatId=" + CatId + "&Name=" + Name + "&IsSlaBreach=" + IsSlaBreach + "&Status=" + Status + "&FromDate=" + FromDate + "&ToDate=" + ToDate + "&NotiId=" + NotiId, "_blank");
    });
    $('#dvServiceComplaincePerc').click(function (e) {
        var Zid = $('#ddlCircle').find(":selected").attr('value');
        var wid = $('#ddlWard').find(":selected").attr('value');
        var CatId = '0';
        var Status = '6';
        var IsSlaBreach = '0';
        var Name = 'All SLA Non-Breached Closed Citizen Services';
        var NotiId = $("#hfTypeId").val();
        var FromDate = $("#hfFromDate").val();
        var ToDate = $("#ToDate").val();
        window.open('/Citizen/AllServiceInfo?TId=All&Zid=' + Zid + "&wid=" + wid + "&CatId=" + CatId + "&Name=" + Name + "&IsSlaBreach=" + IsSlaBreach + "&Status=" + Status + "&FromDate=" + FromDate + "&ToDate=" + ToDate + "&NotiId=" + NotiId, "_blank");
    });
    $('#dvInProgressPendingService').click(function (e) {
        var Zid = $('#ddlCircle').find(":selected").attr('value');
        var wid = $('#ddlWard').find(":selected").attr('value');
        var CatId = '0';
        var Status = '3';
        var IsSlaBreach = '0';
        var Name = 'All  Work In Progress Citizen Services';
        var NotiId = $("#hfTypeId").val();
        var FromDate = $("#hfFromDate").val();
        var ToDate = $("#ToDate").val();
        window.open('/Citizen/AllServiceInfo?TId=All&Zid=' + Zid + "&wid=" + wid + "&CatId=" + CatId + "&Name=" + Name + "&IsSlaBreach=" + IsSlaBreach + "&Status=" + Status + "&FromDate=" + FromDate + "&ToDate=" + ToDate + "&NotiId=" + NotiId, "_blank");
    });
    $('#dvInHoldPendingService').click(function (e) {
        var Zid = $('#ddlCircle').find(":selected").attr('value');
        var wid = $('#ddlWard').find(":selected").attr('value');
        var CatId = '0';
        var Status = '4';
        var IsSlaBreach = '0';
        var Name = 'All  On Hold Citizen Services';
        var NotiId = $("#hfTypeId").val();
        var FromDate = $("#hfFromDate").val();
        var ToDate = $("#ToDate").val();
        window.open('/Citizen/AllServiceInfo?TId=All&Zid=' + Zid + "&wid=" + wid + "&CatId=" + CatId + "&Name=" + Name + "&IsSlaBreach=" + IsSlaBreach + "&Status=" + Status + "&FromDate=" + FromDate + "&ToDate=" + ToDate + "&NotiId=" + NotiId, "_blank");
    });

    $('#dvTotalFeedback').click(function (e) {
        var Zid = $('#ddlCircle').find(":selected").attr('value');
        var wid = $('#ddlWard').find(":selected").attr('value');
        var CatId = '0';
        var Name = 'All Citizen Feedback';
        var NotiId = $("#hfTypeId").val();
        var FromDate = $("#hfFromDate").val();
        var ToDate = $("#ToDate").val();
        window.open('/Citizen/AllFeedbackInfo?TId=All&Zid=' + Zid + "&wid=" + wid + "&CatId=" + CatId + "&Name=" + Name + "&FromDate=" + FromDate + "&ToDate=" + ToDate + "&NotiId=" + NotiId, "_blank");
    });
    $('#dvTotalExcellent').click(function (e) {
        var Zid = $('#ddlCircle').find(":selected").attr('value');
        var wid = $('#ddlWard').find(":selected").attr('value');
        var CatId = '22';
        var Name = 'All Citizen Excellent Feedback';
        var NotiId = $("#hfTypeId").val();
        var FromDate = $("#hfFromDate").val();
        var ToDate = $("#ToDate").val();
        window.open('/Citizen/AllFeedbackInfo?TId=All&Zid=' + Zid + "&wid=" + wid + "&CatId=" + CatId + "&Name=" + Name + "&FromDate=" + FromDate + "&ToDate=" + ToDate + "&NotiId=" + NotiId, "_blank");
    });
    $('#dvTotalExcellent').click(function (e) {
        var Zid = $('#ddlCircle').find(":selected").attr('value');
        var wid = $('#ddlWard').find(":selected").attr('value');
        var CatId = '22';
        var Name = 'All Citizen Excellent Feedback';
        var NotiId = $("#hfTypeId").val();
        var FromDate = $("#hfFromDate").val();
        var ToDate = $("#ToDate").val();
        window.open('/Citizen/AllFeedbackInfo?TId=All&Zid=' + Zid + "&wid=" + wid + "&CatId=" + CatId + "&Name=" + Name + "&FromDate=" + FromDate + "&ToDate=" + ToDate + "&NotiId=" + NotiId, "_blank");
    });
    $('#dvTotalSatisfied').click(function (e) {
        var Zid = $('#ddlCircle').find(":selected").attr('value');
        var wid = $('#ddlWard').find(":selected").attr('value');
        var CatId = '23';
        var Name = 'All Citizen Satisfied Feedback';
        var NotiId = $("#hfTypeId").val();
        var FromDate = $("#hfFromDate").val();
        var ToDate = $("#ToDate").val();
        window.open('/Citizen/AllFeedbackInfo?TId=All&Zid=' + Zid + "&wid=" + wid + "&CatId=" + CatId + "&Name=" + Name + "&FromDate=" + FromDate + "&ToDate=" + ToDate + "&NotiId=" + NotiId, "_blank");
    });
    $('#dvTotalNotSatisfied').click(function (e) {
        var Zid = $('#ddlCircle').find(":selected").attr('value');
        var wid = $('#ddlWard').find(":selected").attr('value');
        var CatId = '24';
        var Name = 'All Citizen Not Satisfied Feedback';
        var NotiId = $("#hfTypeId").val();
        var FromDate = $("#hfFromDate").val();
        var ToDate = $("#ToDate").val();
        window.open('/Citizen/AllFeedbackInfo?TId=All&Zid=' + Zid + "&wid=" + wid + "&CatId=" + CatId + "&Name=" + Name + "&FromDate=" + FromDate + "&ToDate=" + ToDate + "&NotiId=" + NotiId, "_blank");
    });
    $('#dvTotalPoor').click(function (e) {
        var Zid = $('#ddlCircle').find(":selected").attr('value');
        var wid = $('#ddlWard').find(":selected").attr('value');
        var CatId = '25';
        var Name = 'All Citizen Poor Feedback';
        var NotiId = $("#hfTypeId").val();
        var FromDate = $("#hfFromDate").val();
        var ToDate = $("#ToDate").val();
        window.open('/Citizen/AllFeedbackInfo?TId=All&Zid=' + Zid + "&wid=" + wid + "&CatId=" + CatId + "&Name=" + Name + "&FromDate=" + FromDate + "&ToDate=" + ToDate + "&NotiId=" + NotiId, "_blank");
    });


   
}


