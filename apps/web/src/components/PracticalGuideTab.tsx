import {
  Car,
  ExternalLink,
  Plane,
  ShieldAlert,
  Smartphone,
  Star,
  Sun,
} from "lucide-react";
import type { TravelPlan } from "../types";
import { formatRmb, safeExternalUrl } from "../utils/settings";

interface PracticalGuideTabProps {
  plan: TravelPlan;
}

const SEASON_ROWS: Array<{
  key: "spring" | "summer" | "autumn" | "winter";
  label: string;
}> = [
  { key: "spring", label: "春季" },
  { key: "summer", label: "夏季" },
  { key: "autumn", label: "秋季" },
  { key: "winter", label: "冬季" },
];

export function PracticalGuideTab({ plan }: PracticalGuideTabProps) {
  const drive = plan.selfDriveGuide;
  const directDrive = drive?.wuhanDirectDriveComparison;

  return (
    <div className="guide-stack">
      {/* Wuhan Departure Options */}
      <section className="guide-card">
        <h3 className="guide-card-title">
          <Plane size={19} />
          武汉出发交通方案
        </h3>
        <p className="editorial-intro">{plan.wuhanDeparture.intro}</p>
        <p className="editorial-details">{plan.wuhanDeparture.details}</p>

        <div className="table-scroll">
          <table className="atlas-table">
            <thead>
              <tr>
                <th>方式</th>
                <th>航线 / 路线</th>
                <th>航司 / 车次</th>
                <th>参考耗时</th>
                <th>往返参考价</th>
                <th>实用提示</th>
              </tr>
            </thead>
            <tbody>
              {(plan.wuhanDeparture.options || []).map((opt, idx) => (
                <tr key={idx}>
                  <td>
                    <span className="badge badge-teal">{opt.mode}</span>
                  </td>
                  <td style={{ fontWeight: 600 }}>{opt.route}</td>
                  <td>{opt.carriers}</td>
                  <td className="tabular">{opt.duration}</td>
                  <td className="tabular" style={{ fontWeight: 700 }}>
                    {formatRmb(opt.roundTripRmb)}
                  </td>
                  <td style={{ color: "var(--ink-muted)" }}>{opt.tips}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Self-Drive & Wuhan Direct Drive Comparison */}
      {drive ? (
        <section className="guide-card">
          <h3 className="guide-card-title">
            <Car size={19} />
            自驾路线与「枢纽租车 vs 武汉直开私家车」对比
          </h3>
          <p className="editorial-intro">{drive.intro}</p>
          <p className="editorial-details">{drive.details}</p>

          <div className="drive-compare-grid">
            <div className="drive-option-card recommended">
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 8,
                }}
              >
                <strong style={{ fontSize: 15, color: "var(--atlas-teal)" }}>
                  方案 A：{drive.hubCity}落地租车自驾
                </strong>
                <span className="badge badge-teal">推荐对比</span>
              </div>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 5,
                  fontSize: 13,
                }}
                className="tabular"
              >
                <div>推荐车型：{drive.recommendedVehicle}</div>
                <div>
                  日均租金：<strong>{formatRmb(drive.dailyRentalRmb)}</strong> / 天
                </div>
                <div>
                  预计总里程：<strong>{drive.totalDrivingKm.toLocaleString("zh-CN")} km</strong>
                </div>
                <div>
                  油费估算：{formatRmb(drive.estimatedFuelRmb)} · 过路费：
                  {formatRmb(drive.estimatedTollsRmb)}
                </div>
                <div style={{ color: "var(--ink-secondary)", marginTop: 4 }}>
                  <strong>路况：</strong>
                  {drive.roadConditions}
                </div>
                <div style={{ color: "var(--ink-secondary)" }}>
                  <strong>海拔与安全：</strong>
                  {drive.altitudeAndSafetyTips}
                </div>
              </div>
            </div>

            {directDrive ? (
              <div className="drive-option-card">
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 8,
                  }}
                >
                  <strong style={{ fontSize: 15, color: "var(--ink)" }}>
                    方案 B：从武汉直接开私家车出发
                  </strong>
                  <span className="badge badge-sand">长途参考</span>
                </div>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 5,
                    fontSize: 13,
                  }}
                  className="tabular"
                >
                  <div>
                    往返/单程参考里程：
                    <strong>
                      {directDrive.totalKmFromWuhan.toLocaleString("zh-CN")} km
                    </strong>
                  </div>
                  <div>主要高速：{directDrive.highwayRoute}</div>
                  <div>
                    需额外增加驾驶天数：
                    <strong>{directDrive.extraDrivingDays} 天</strong>
                  </div>
                  <div>
                    额外油费：{formatRmb(directDrive.estimatedFuelRmb)} · 过路费：
                    {formatRmb(directDrive.estimatedTollsRmb)}
                  </div>
                  <div
                    style={{
                      marginTop: 6,
                      padding: "8px 10px",
                      background: "var(--bg-cream)",
                      borderRadius: 6,
                      border: "1px solid var(--border-sand)",
                      fontSize: 12.5,
                      color: "var(--ink-secondary)",
                    }}
                  >
                    <strong>对比结论：</strong>
                    {directDrive.verdict}
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      {/* SIM Cards Multi-Channel Table */}
      <section className="guide-card">
        <h3 className="guide-card-title">
          <Smartphone size={19} />
          电话卡 / eSIM 多渠道对比（含办理难度 1–5 星）
        </h3>
        <div className="table-scroll">
          <table className="atlas-table">
            <thead>
              <tr>
                <th>购买渠道 / 运营商</th>
                <th>套餐与有效期</th>
                <th>参考价格</th>
                <th>办理难度</th>
                <th>实名制</th>
                <th>说明与操作要点</th>
                <th>链接</th>
              </tr>
            </thead>
            <tbody>
              {(plan.simOptions || []).map((sim, idx) => (
                <tr key={idx}>
                  <td>
                    <div style={{ fontWeight: 700 }}>{sim.channel}</div>
                    <div style={{ fontSize: 11.5, color: "var(--ink-subtle)" }}>
                      {sim.provider}
                    </div>
                  </td>
                  <td className="tabular">
                    <div>{sim.dataPlan}</div>
                    <div style={{ fontSize: 11.5, color: "var(--ink-subtle)" }}>
                      有效期 {sim.validityDays} 天
                    </div>
                  </td>
                  <td
                    className="tabular"
                    style={{ fontWeight: 700, color: "var(--atlas-teal)" }}
                  >
                    {formatRmb(sim.priceRmb)}
                  </td>
                  <td>
                    <div
                      className="stars-row"
                      aria-label={`办理难度 ${sim.difficulty} 星`}
                    >
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star
                          key={n}
                          size={13}
                          fill={n <= sim.difficulty ? "currentColor" : "none"}
                        />
                      ))}
                    </div>
                    <div style={{ fontSize: 10.5, color: "var(--ink-muted)" }}>
                      {sim.difficulty}/5{" "}
                      {sim.difficulty <= 2
                        ? "简单"
                        : sim.difficulty === 3
                          ? "适中"
                          : "偏繁琐"}
                    </div>
                  </td>
                  <td>
                    <span
                      className={`badge ${
                        sim.realNameRequired ? "badge-ochre" : "risk-low"
                      }`}
                    >
                      {sim.realNameRequired ? "需护照实名" : "免实名"}
                    </span>
                  </td>
                  <td style={{ maxWidth: 280 }}>
                    <div style={{ fontWeight: 600, fontSize: 12.5 }}>
                      {sim.intro}
                    </div>
                    <div
                      style={{
                        fontSize: 12,
                        color: "var(--ink-muted)",
                        marginTop: 2,
                      }}
                    >
                      {sim.details}
                    </div>
                  </td>
                  <td>
                    <a
                      href={safeExternalUrl(sim.purchaseLink)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline btn-sm"
                    >
                      查看 <ExternalLink size={11} />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Foreigner Restrictions */}
      <section className="guide-card">
        <h3 className="guide-card-title">
          <ShieldAlert size={19} />
          外国人出行限制与避坑须知
        </h3>
        <p className="editorial-intro">{plan.foreignerRestrictions.intro}</p>
        <p className="editorial-details">{plan.foreignerRestrictions.details}</p>

        <div className="restriction-grid">
          <div className="restriction-item">
            <strong style={{ color: "var(--atlas-teal)", fontSize: 12.5 }}>
              签证与边防政策
            </strong>
            <p className="editorial-details" style={{ marginTop: 4 }}>
              {plan.foreignerRestrictions.visaPolicy}
            </p>
          </div>
          <div className="restriction-item">
            <strong style={{ color: "var(--atlas-teal)", fontSize: 12.5 }}>
              驾照与租车规定
            </strong>
            <p className="editorial-details" style={{ marginTop: 4 }}>
              {plan.foreignerRestrictions.drivingLicensePolicy}
            </p>
          </div>
          <div className="restriction-item">
            <strong style={{ color: "var(--atlas-teal)", fontSize: 12.5 }}>
              支付与现金建议
            </strong>
            <p className="editorial-details" style={{ marginTop: 4 }}>
              {plan.foreignerRestrictions.paymentAndCash}
            </p>
          </div>
          <div className="restriction-item">
            <strong style={{ color: "var(--atlas-teal)", fontSize: 12.5 }}>
              本地 App / 语言门槛
            </strong>
            <p className="editorial-details" style={{ marginTop: 4 }}>
              {plan.foreignerRestrictions.localAppBarriers}
            </p>
          </div>
        </div>

        {plan.foreignerRestrictions.permitsAndSafetyTips?.length > 0 ? (
          <div
            style={{
              marginTop: 12,
              background: "var(--bg-sand)",
              borderRadius: 8,
              padding: "10px 14px",
            }}
          >
            <strong style={{ fontSize: 12.5, color: "var(--terracotta-soft)" }}>
              许可证与安全提醒清单
            </strong>
            <ul
              style={{
                margin: "6px 0 0",
                paddingLeft: 18,
                fontSize: 12.5,
                color: "var(--ink-secondary)",
              }}
            >
              {plan.foreignerRestrictions.permitsAndSafetyTips.map((tip, i) => (
                <li key={i} style={{ marginBottom: 4 }}>
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </section>

      {/* 4-Season Detailed Matrix */}
      <section className="guide-card">
        <h3 className="guide-card-title">
          <Sun size={19} />
          四季对比表（最佳：{plan.seasons.bestSeason}）
        </h3>
        <p className="editorial-intro">{plan.seasons.intro}</p>

        <div className="table-scroll">
          <table className="atlas-table">
            <thead>
              <tr>
                <th>季节</th>
                <th>气温区间</th>
                <th>客流 / 拥挤度</th>
                <th>价格指数</th>
                <th>季节亮点</th>
                <th>详述建议</th>
              </tr>
            </thead>
            <tbody>
              {SEASON_ROWS.map(({ key, label }) => {
                const s = plan.seasons[key];
                return (
                  <tr key={key}>
                    <td style={{ fontWeight: 700, whiteSpace: "nowrap" }}>
                      {label}
                    </td>
                    <td className="tabular" style={{ whiteSpace: "nowrap" }}>
                      {s.tempRangeC}
                    </td>
                    <td>{s.crowdLevel}</td>
                    <td>{s.priceIndex}</td>
                    <td>{s.highlights}</td>
                    <td style={{ maxWidth: 320 }}>
                      <div style={{ fontWeight: 600 }}>{s.intro}</div>
                      <div
                        style={{
                          fontSize: 12,
                          color: "var(--ink-muted)",
                          marginTop: 2,
                        }}
                      >
                        {s.details}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
