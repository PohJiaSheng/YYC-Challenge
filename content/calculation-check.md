# Calculation Check

## Confirmed scenario

ABC Sdn. Bhd. has a 31 December 2026 accounting year end. Its basis period for
YA 2026 is 1 January 2026 to 31 December 2026.

ABC advanced RM120,000 to Mr Lee on 1 August 2026. The advance was
interest-free and came entirely from retained earnings, which are internal
funds. Mr Lee repaid RM20,000 on 15 November 2026, before November month end.
There were no other advances or repayments, and no interest was charged,
accrued or paid.

## Official formula source

PR 8/2015 states that interest income deemed to be received is computed monthly
using:

```text
1/12 x A x B
```

where:

- `A` is the total amount of loans or advances outstanding at the end of the
  calendar month; and
- `B` is the ALR of commercial banks published by BNM on interest-free loans or
  advances at the end of the calendar month, or another reference lending rate
  prescribed by the Director General if no ALR is published.

The PR also states that total loans or advances outstanding at calendar month
end means the balance after deducting repayments and adding new loans or
advances made during that month.

Source: PR 8/2015, para. 5.1, `LOAN_OR_ADVANCES_TO_DIRECTOR.pdf`, PDF p. 11 /
PR p. 8. Repayment mechanics are also illustrated in Example 15, PDF pp. 14-15
/ PR pp. 11-12.

## Confirmed month-end balances

| Month | Month-end balance | Reason |
|---|---:|---|
| August 2026 | RM120,000 | RM120,000 advanced on 1 August; no repayment before month end |
| September 2026 | RM120,000 | No repayment or additional advance |
| October 2026 | RM120,000 | No repayment or additional advance |
| November 2026 | RM100,000 | RM20,000 repaid on 15 November, before month end |
| December 2026 | RM100,000 | No further advance or repayment |

## Illustrative rate

Illustrative ALR: 5% — actual monthly BNM rates must be used. It must not be
described as the official current rate. Actual filing would require the
applicable official monthly ALR or prescribed reference rate.

## Requested calculation

### August to October

```text
RM120,000 x Illustrative ALR: 5% — actual monthly BNM rates must be used x 1/12 x 3
= RM120,000 x 0.05 x 0.25
= RM1,500.00
```

### November to December

```text
RM100,000 x Illustrative ALR: 5% — actual monthly BNM rates must be used x 1/12 x 2
= RM100,000 x 0.05 x 0.1666667
= RM833.33
```

### Total illustrative deemed interest

```text
RM1,500.00 + RM833.33 = RM2,333.33
```

## Verification result

The illustrative deemed-interest amount is **RM2,333.33**.

The November repayment affects later month-end balances because PR 8/2015
computes the balance at the end of each calendar month after deducting
repayments made during that month. The RM20,000 repayment on 15 November 2026
therefore reduces the November and December balances to RM100,000. It does not
change the already-ended August, September and October month-end balances.

## Video wording

Use:

> Using Illustrative ALR: 5% — actual monthly BNM rates must be used, ABC's
> deemed interest is RM1,500 for August to October, plus RM833.33 for November
> to December, giving RM2,333.33.

Do not say:

> The illustrative ALR is the official ALR.

## Remaining human check

Confirm the official monthly ALR for August to December 2026 before using this
calculation for any real filing or legal conclusion outside the fictional video.
