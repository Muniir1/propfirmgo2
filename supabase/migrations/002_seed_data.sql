-- Seed Data for PropFirmGo
-- Sample prop firms and discount codes for development

-- Insert sample prop firms
INSERT INTO prop_firms (name, description, profit_split, max_funding, platforms, logo_url, rating, payout_speed, website_url, is_active)
VALUES
  (
    'FTMO',
    'One of the most popular prop trading firms with a rigorous evaluation process. Known for reliability and excellent trader support.',
    80,
    400000,
    ARRAY['MT4', 'MT5', 'cTrader'],
    '/images/firms/ftmo.png',
    4.8,
    '24-48 hours',
    'https://ftmo.com',
    TRUE
  ),
  (
    'The5ers',
    'Instant funding prop firm with flexible evaluation options. Great for forex and indices traders seeking quick funding.',
    100,
    4000000,
    ARRAY['MT5'],
    '/images/firms/the5ers.png',
    4.7,
    '24 hours',
    'https://the5ers.com',
    TRUE
  ),
  (
    'Topstep',
    'Leading futures prop trading firm with a straightforward evaluation. Perfect for futures traders looking for funded accounts.',
    90,
    150000,
    ARRAY['NinjaTrader', 'Tradovate', 'TradingView'],
    '/images/firms/topstep.png',
    4.6,
    '24 hours',
    'https://topstep.com',
    TRUE
  ),
  (
    'Funded Trading Plus',
    'Flexible prop firm with multiple account types and evaluation options. Offers scaling plans up to $2.5M.',
    80,
    2500000,
    ARRAY['MT4', 'MT5'],
    '/images/firms/fundedtradingplus.png',
    4.5,
    '48 hours',
    'https://fundedtradingplus.com',
    TRUE
  ),
  (
    'My Forex Funds',
    'Popular forex prop firm with competitive pricing and rapid evaluations. Multiple challenge types available.',
    85,
    600000,
    ARRAY['MT4', 'MT5'],
    '/images/firms/myforexfunds.png',
    4.4,
    '24-48 hours',
    'https://myforexfunds.com',
    TRUE
  ),
  (
    'Lucid Trading',
    'New prop firm with innovative features and competitive profit splits. Instant funding options available.',
    90,
    200000,
    ARRAY['MT5', 'cTrader'],
    '/images/firms/lucidtrading.png',
    4.3,
    '24 hours',
    'https://lucidtrading.com',
    TRUE
  ),
  (
    'E8 Funding',
    'Fast-growing prop firm known for quick evaluations and reliable payouts. Multiple account sizes available.',
    80,
    400000,
    ARRAY['MT4', 'MT5'],
    '/images/firms/e8funding.png',
    4.5,
    '24 hours',
    'https://e8funding.com',
    TRUE
  ),
  (
    'True Forex Funds',
    'Trusted prop firm with transparent rules and excellent customer support. Popular among professional traders.',
    80,
    400000,
    ARRAY['MT4', 'MT5'],
    '/images/firms/trueforexfunds.png',
    4.4,
    '48 hours',
    'https://trueforexfunds.com',
    TRUE
  ),
  (
    'Surge Trader',
    'Audition-based prop firm with unique evaluation structure. Known for trader-friendly rules.',
    75,
    1000000,
    ARRAY['MT4', 'MT5', 'NinjaTrader'],
    '/images/firms/surgetrader.png',
    4.2,
    '24-48 hours',
    'https://surgetrader.com',
    TRUE
  ),
  (
    'Apex Trader Funding',
    'Futures-focused prop firm with one-step evaluation. Popular for its simplicity and quick funding.',
    100,
    300000,
    ARRAY['NinjaTrader', 'Tradovate', 'Rithmic'],
    '/images/firms/apextrader.png',
    4.6,
    '24 hours',
    'https://apextraderfunding.com',
    TRUE
  );

-- Insert sample discount codes
INSERT INTO discount_codes (firm_id, code, discount_percent, expiration_date, description, usage_limit, is_active)
SELECT 
  id,
  'PROPFIRMGO40',
  40,
  NOW() + INTERVAL '30 days',
  'Exclusive 40% discount for PropFirmGo users',
  1000,
  TRUE
FROM prop_firms WHERE name = 'FTMO';

INSERT INTO discount_codes (firm_id, code, discount_percent, expiration_date, description, usage_limit, is_active)
SELECT 
  id,
  'SAVE50NOW',
  50,
  NOW() + INTERVAL '14 days',
  'Limited time 50% off on all challenges',
  500,
  TRUE
FROM prop_firms WHERE name = 'The5ers';

INSERT INTO discount_codes (firm_id, code, discount_percent, expiration_date, description, usage_limit, is_active)
SELECT 
  id,
  'TOPSTEP90',
  90,
  NOW() + INTERVAL '7 days',
  'Flash sale: 90% off Topstep challenge!',
  100,
  TRUE
FROM prop_firms WHERE name = 'Topstep';

INSERT INTO discount_codes (firm_id, code, discount_percent, expiration_date, description, usage_limit, is_active)
SELECT 
  id,
  'FTPLUS30',
  30,
  NOW() + INTERVAL '60 days',
  '30% discount on all account sizes',
  2000,
  TRUE
FROM prop_firms WHERE name = 'Funded Trading Plus';

INSERT INTO discount_codes (firm_id, code, discount_percent, expiration_date, description, usage_limit, is_active)
SELECT 
  id,
  'LUCID40',
  40,
  NOW() + INTERVAL '21 days',
  'New trader special: 40% off',
  750,
  TRUE
FROM prop_firms WHERE name = 'Lucid Trading';

INSERT INTO discount_codes (firm_id, code, discount_percent, expiration_date, description, usage_limit, is_active)
SELECT 
  id,
  'E8SAVE25',
  25,
  NOW() + INTERVAL '45 days',
  '25% off your first evaluation',
  1500,
  TRUE
FROM prop_firms WHERE name = 'E8 Funding';

INSERT INTO discount_codes (firm_id, code, discount_percent, expiration_date, description, usage_limit, is_active)
SELECT 
  id,
  'APEX80',
  80,
  NOW() + INTERVAL '10 days',
  'Mega sale: 80% off evaluation fee',
  200,
  TRUE
FROM prop_firms WHERE name = 'Apex Trader Funding';

INSERT INTO discount_codes (firm_id, code, discount_percent, expiration_date, description, usage_limit, is_active)
SELECT 
  id,
  'TRUE35',
  35,
  NOW() + INTERVAL '30 days',
  '35% off all True Forex Funds challenges',
  1000,
  TRUE
FROM prop_firms WHERE name = 'True Forex Funds';

INSERT INTO discount_codes (firm_id, code, discount_percent, expiration_date, description, usage_limit, is_active)
SELECT 
  id,
  'SURGE20',
  20,
  NOW() + INTERVAL '90 days',
  'Ongoing 20% discount for new traders',
  5000,
  TRUE
FROM prop_firms WHERE name = 'Surge Trader';

INSERT INTO discount_codes (firm_id, code, discount_percent, expiration_date, description, usage_limit, is_active)
SELECT 
  id,
  'MFF45',
  45,
  NOW() + INTERVAL '15 days',
  'Special offer: 45% off challenges',
  600,
  TRUE
FROM prop_firms WHERE name = 'My Forex Funds';
