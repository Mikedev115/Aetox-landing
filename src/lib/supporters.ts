export type Supporter =
  | {
      name: string;
      amount: number | null;
      supportedOn?: string;
    }
  | {
      anonymous: true;
      amount: number | null;
      supportedOn?: string;
    };

// Add confirmed contributions here, newest first. The page derives its total
// from this list and prints each name with that supporter's own amount.
export const SUPPORTERS: readonly Supporter[] = [
  {
    name: "นาย ศักย์วรากร ธนู้****",
    amount: 1000,
    supportedOn: "2026-12-20",
  },
  {
    name: "นาย พลวรรก์ ฉัตร****",
    amount: 200,
    supportedOn: "2026-12-20",
  },
  {
    name: "นาย ก่อเกียรติ ศรีวงศ์ ณ อยู่****",
    amount: 200,
    supportedOn: "2026-12-13",
  },
  {
    name: "นาย สุทัศน์ ภา****",
    amount: 500,
    supportedOn: "2026-12-11",
  },
  {
    name: "ทวีศักดิ์ วนั****",
    amount: 51000,
    supportedOn: "2026-11-18",
  },
  {
    name: "MR SIAM WAN****",
    amount: 300,
    supportedOn: "2026-11-10",
  },
  {
    name: "คุณก้องกุล กุ****",
    amount: 1000,
    supportedOn: "2026-11-10",
  },
  {
    name: "นาย ชนกานต์ นน****",
    amount: 999,
    supportedOn: "2026-11-10",
  },
  {
    name: "คุณภูมิพัชญ์ อั****",
    amount: 1000,
    supportedOn: "2026-11-08",
  },
  {
    name: "เฉลิมพงษ์ อัศ****",
    amount: 600,
    supportedOn: "2026-10-31",
  },
  {
    name: "ร้านชูชาติการค้า",
    amount: 150,
    supportedOn: "2026-10-27",
  },
  {
    name: "กายวัฒน์ ช***",
    amount: 100,
    supportedOn: "2026-10-27",
  },
  {
    name: "Vichai Dac****",
    amount: 100,
    supportedOn: "2026-10-25",
  },
  {
    name: "ณัฐพล ส****",
    amount: 500,
    supportedOn: "2026-10-16",
  },
  {
    name: "เจษฎา ว***",
    amount: 499,
    supportedOn: "2026-10-08",
  },
  {
    name: "ปริญญา n***",
    amount: 500,
    supportedOn: "2026-10-06",
  },
  {
    name: "วสุ แก้****",
    amount: 500,
    supportedOn: "2026-10-01",
  },
  {
    name: "สุภิพงษ์ จัน****",
    amount: 100,
    supportedOn: "2026-10-01",
  },
  {
    name: "กิตติภณ สุข****",
    amount: 200,
    supportedOn: "2026-09-15",
  },
  {
    name: "คุณบี MP",
    amount: 300,
    supportedOn: "2026-09-15",
  },
  {
    name: "Andrew Warodom",
    amount: 2123.45,
    supportedOn: "2026-09-14",
  },
  {
    name: "พรรณเชษฐ์ ไชยชมภู",
    amount: 500,
    supportedOn: "2026-09-13",
  },
  {
    name: "ไพโรจน์ BUGpairoj",
    amount: 2000,
    supportedOn: "2026-09-11",
  },
];

export const supportTotal = SUPPORTERS.reduce(
  (total, supporter) => total + (supporter.amount ?? 0),
  0,
);
