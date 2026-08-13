import {
  Assignment,
  CheckCircle,
  HourglassEmpty,
  CancelOutlined,
  TrendingUp,
  TrendingDown,
} from '@mui/icons-material';

import { useMemo, useState } from 'react';

import OrderTable
  from '../components/orders/OrderTable';

import initialOrders
  from '../data/mockOrders';

function Orders() {

  const [orders, setOrders] =
    useState(initialOrders);

  const [activeTab, setActiveTab] =
    useState('OPEN');

  const tabs = [
    {
      id: 'OPEN',
      label: 'Open Orders',
      icon: <HourglassEmpty />,
    },
    {
      id: 'COMPLETED',
      label: 'Completed',
      icon: <CheckCircle />,
    },
    {
      id: 'CANCELLED',
      label: 'Cancelled',
      icon: <CancelOutlined />,
    },
    {
      id: 'ALL',
      label: 'All Orders',
      icon: <Assignment />,
    },
  ];

  const filteredOrders = useMemo(() => {

    if (activeTab === 'ALL') {
      return orders;
    }

    return orders.filter(
      (order) =>
        order.status === activeTab
    );

  }, [orders, activeTab]);

  const handleCancelOrder = (orderId) => {

    const confirmed = window.confirm(
      'Are you sure you want to cancel this order?'
    );

    if (!confirmed) {
      return;
    }

    setOrders((currentOrders) =>
      currentOrders.map((order) => {

        if (order.id !== orderId) {
          return order;
        }

        return {
          ...order,
          status: 'CANCELLED',
        };

      })
    );
  };

  const openOrders = orders.filter(
    (order) =>
      order.status === 'OPEN'
  ).length;

  const completedOrders = orders.filter(
    (order) =>
      order.status === 'COMPLETED'
  ).length;

  const cancelledOrders = orders.filter(
    (order) =>
      order.status === 'CANCELLED'
  ).length;

  return (
    <main className="main-content">

      {/* PAGE HEADER */}

      <div className="page-header">

        <div>

          <h1>
            Orders
          </h1>

          <p>
            View and manage your trading orders.
          </p>

        </div>

        <div className="orders-summary">

          <span>
            {openOrders} open orders
          </span>

        </div>

      </div>

      {/* ORDER SUMMARY CARDS */}

      <div className="orders-summary-grid">

        <div className="order-summary-card">

          <div className="order-summary-icon blue">
            <HourglassEmpty />
          </div>

          <div>

            <span>
              Open Orders
            </span>

            <strong>
              {openOrders}
            </strong>

          </div>

        </div>

        <div className="order-summary-card">

          <div className="order-summary-icon green">
            <CheckCircle />
          </div>

          <div>

            <span>
              Completed
            </span>

            <strong>
              {completedOrders}
            </strong>

          </div>

        </div>

        <div className="order-summary-card">

          <div className="order-summary-icon red">
            <CancelOutlined />
          </div>

          <div>

            <span>
              Cancelled
            </span>

            <strong>
              {cancelledOrders}
            </strong>

          </div>

        </div>

        <div className="order-summary-card">

          <div className="order-summary-icon purple">
            <Assignment />
          </div>

          <div>

            <span>
              Total Orders
            </span>

            <strong>
              {orders.length}
            </strong>

          </div>

        </div>

      </div>

      {/* ORDER TABS */}

      <div className="orders-card">

        <div className="orders-tabs">

          {tabs.map((tab) => (

            <button
              key={tab.id}
              className={
                activeTab === tab.id
                  ? 'orders-tab active'
                  : 'orders-tab'
              }
              onClick={() =>
                setActiveTab(tab.id)
              }
            >

              {tab.icon}

              <span>
                {tab.label}
              </span>

              <strong>

                {tab.id === 'ALL'
                  ? orders.length
                  : orders.filter(
                      (order) =>
                        order.status ===
                        tab.id
                    ).length}

              </strong>

            </button>

          ))}

        </div>

        {/* TABLE */}

        <OrderTable
          orders={filteredOrders}
          onCancelOrder={
            handleCancelOrder
          }
        />

      </div>

    </main>
  );
}

export default Orders;