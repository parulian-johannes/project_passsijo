import { Fragment } from 'react';
import { texts } from '../../i18n/texts';
import { useLanguage } from '../../theme';
import Divider from './Divider';
import OrderLine from './OrderLine';
import SectionBody from './SectionBody';
import SectionCard from './SectionCard';

/**
 * Kartu "Order terbaru" di Beranda: order run aktif, terbaru dulu, apa pun statusnya (sama dengan web).
 *
 * @param {object} props
 * @param {ReturnType<typeof import('../../hooks/useHomeData').useLatestOrders>} props.query
 * @param {() => void} props.onSeeAll Ke daftar order.
 * @param {(order: any) => void} props.onSelect Ke Detail order.
 * @returns {JSX.Element}
 */
export default function LatestOrders({ query, onSeeAll, onSelect }) {
  useLanguage();
  return (
    <SectionCard title={texts.ordersLatest} linkLabel={texts.allOrders} onPressLink={onSeeAll}>
      <SectionBody query={query} errorTitle={texts.openOrdersErrorTitle} emptyText={texts.ordersEmptyTitle}>
        {(orders) =>
          orders.map((order, index) => (
            <Fragment key={order.orderId}>
              {index > 0 ? <Divider /> : null}
              <OrderLine order={order} onPress={onSelect} />
            </Fragment>
          ))
        }
      </SectionBody>
    </SectionCard>
  );
}
