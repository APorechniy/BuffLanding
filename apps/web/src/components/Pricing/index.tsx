import { TARIFFS, type Tariff } from "@buffvpn/shared";
import styles from "./index.module.css";

interface PricingProps {
    onSelectTariff: (plan: Tariff) => void;
    onOpenTrial: () => void;
}

// Явное сопоставление индекса → стили карточки/бейджа/кнопки
const themeMap = [
    {
        card: styles.cardBlue,
        badge: styles.badgeBlue,
        button: styles.btnBlue,
    },
    {
        card: styles.cardEmerald,
        badge: styles.badgeEmerald,
        button: styles.btnEmerald,
    },
    {
        card: styles.cardWhite,
        badge: styles.badgeWhite,
        button: styles.btnWhite,
    },
] as const;

export const Pricing = ({ onSelectTariff, onOpenTrial }: PricingProps) => {
    const trialPlan = TARIFFS["trial"];

    // Нижний ряд: 1 месяц, 2 месяца, 3 месяца
    const regularPlans = [TARIFFS["30"], TARIFFS["60"], TARIFFS["90"]];

    const renderFeatures = (plan: Tariff) => (
        <ul className={styles.featuresList}>
            <li className={styles.featureItem}>
                <span className={styles.checkMark}>✔</span>
                <span>Трафик: {plan.total_gb} ГБ</span>
            </li>
            <li className={styles.featureItem}>
                <span className={styles.checkMark}>✔</span>
                <span>Устройств: до {plan.devices} шт.</span>
            </li>
            <li className={styles.featureItem}>
                <span className={styles.checkMark}>✔</span>
                <span>Протокол: VLESS Reality</span>
            </li>
            <li className={styles.featureItem}>
                <span className={styles.checkMark}>✔</span>
                <span>Канал: до 10 Гбит/с</span>
            </li>
        </ul>
    );

    return (
        <section id="pricing" className={styles.pricingSection}>
            <div className="container">
                <div className={styles.header}>
                    <h2 className={styles.title}>Тарифные планы</h2>
                    <p className={styles.subtitle}>
                        Выберите оптимальный период для работы и развлечений:
                    </p>
                </div>

                <div className={styles.bottomRow}>
                    {regularPlans.map((plan, index) => {
                        const theme = themeMap[index] ?? themeMap[0];

                        return (
                            <div
                                key={plan.id}
                                className={`${styles.card} ${theme.card}`}
                            >
                                {plan.badge && (
                                    <div className={`${styles.badge} ${theme.badge}`}>
                                        {plan.badge}
                                    </div>
                                )}
                                <div className={styles.icon}>{plan.icon}</div>
                                <h3 className={styles.planName}>{plan.name}</h3>

                                <div className={styles.cost}>{plan.price} ₽</div>
                                <div className={styles.period}>на {plan.days} дней свободы</div>

                                {renderFeatures(plan)}

                                <button
                                    type="button"
                                    onClick={() => onSelectTariff(plan)}
                                    className={`${styles.btnBuy} ${theme.button}`}
                                >
                                    Купить
                                </button>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};