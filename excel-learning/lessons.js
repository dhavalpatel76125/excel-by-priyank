/* ---------- 3. TASKS ---------- */
var TASKS = [
{n:1,tag:"Setup",title:"Create five new columns: Gross Sales, Discount Amount, Net Sales, Sales Status, Incentive",
 steps:[
  "First check J:N. If they contain task-list text, cut that text and paste it into a separate sheet named <b>Tasks</b>. Then click <b>J1</b>, directly after <i>Payment</i>.",
  "Type <b>Gross Sales</b> \u2192 <b>Tab</b> \u2192 <b>Discount Amount</b> \u2192 Tab \u2192 <b>Net Sales</b> \u2192 Tab \u2192 <b>Sales Status</b> \u2192 Tab \u2192 <b>Incentive</b> \u2192 <b>Enter</b>.",
  "Select <b>A1:N1</b> and press <b>Ctrl+B</b> so every heading is bold.",
  "Check that headings J1:N1 are next to the original data, with no blank columns between them."
 ],
 answer:"Row 1 now reads: Order ID \u00B7 Salesperson \u00B7 Region \u00B7 Product \u00B7 Category \u00B7 Units \u00B7 Unit Price \u00B7 Discount % \u00B7 Payment \u00B7 <b>Gross Sales \u00B7 Discount Amount \u00B7 Net Sales \u00B7 Sales Status \u00B7 Incentive</b>.",
 tip:"Never leave a blank column between the data and the new columns \u2014 SUM, filters and pivot tables stop reading at a blank column."},

{n:2,tag:"Formula",title:"Calculate Gross Sales = Units \u00D7 Unit Price",
 steps:[
  "Click <b>J2</b>.",
  "Type <code>=F2*G2</code> and press <b>Enter</b> (F = Units, G = Unit Price).",
  "Click J2 again and hover the bottom-right corner until the cursor becomes a thin black <b>+</b>.",
  "<b>Double-click</b> the fill handle \u2014 the formula fills down to J26 automatically.",
  "Check J2 = <b>180,000</b> (4 \u00D7 45,000). If it is, everything is correct."
 ],
 formula:"=F2*G2",
 answer:"Gross Sales column total = <b>\u20B919,45,500</b>",
 tip:"If you only see one cell filled, drag the fill handle down to J26 manually instead of double-clicking."},

{n:3,tag:"Formula",title:"Calculate Discount Amount using Gross Sales and Discount %",
 steps:[
  "Click <b>K2</b>.",
  "Type <code>=J2*H2</code> and press Enter.",
  "Fill down to K26 (double-click the fill handle).",
  "Check K2 = <b>18,000</b> (10% of 180,000)."
 ],
 formula:"=J2*H2",
 answer:"Total Discount Amount = <b>\u20B91,57,010</b>",
 tip:"Column H is already stored as a decimal (0.1 = 10%), so no /100 is needed."},

{n:4,tag:"Formula",title:"Calculate Net Sales = Gross Sales \u2212 Discount Amount",
 steps:[
  "Click <b>L2</b>.",
  "Type <code>=J2-K2</code> and press Enter.",
  "Fill down to L26.",
  "Check L2 = <b>162,000</b> (180,000 \u2212 18,000)."
 ],
 formula:"=J2-K2",
 answer:"Total Net Sales = <b>\u20B917,88,490</b>",
 tip:"Cross-check: Total Gross (19,45,500) \u2212 Total Discount (1,57,010) must equal Total Net (17,88,490)."},

{n:5,tag:"Logic",title:'Use IF to show "High" when Net Sales \u2265 \u20B91,00,000, otherwise "Normal"',
 steps:[
  "Click <b>M2</b>.",
  'Type <code>=IF(L2&gt;=100000,"High","Normal")</code> and press Enter.',
  "Fill down to M26.",
  "Check: ORD101 shows <b>High</b>, ORD102 shows <b>Normal</b>."
 ],
 formula:'=IF(L2>=100000,"High","Normal")',
 answer:"<b>7 High</b> orders (ORD101, 103, 107, 109, 119, 120, 125) and <b>18 Normal</b> orders.",
 tip:'Use straight quotes " not curly \u201C \u201D. Text inside IF must always be inside double quotes.'},

{n:6,tag:"Logic",title:"Use IF to give \u20B92,000 incentive when Net Sales \u2265 \u20B91,00,000, otherwise \u20B9500",
 steps:[
  "Click <b>N2</b>.",
  "Type <code>=IF(L2&gt;=100000,2000,500)</code> and press Enter.",
  "Fill down to N26.",
  "Check: ORD101 = <b>2000</b>, ORD102 = <b>500</b>."
 ],
 formula:"=IF(L2>=100000,2000,500)",
 answer:"Total Incentive = 7\u00D72000 + 18\u00D7500 = <b>\u20B923,000</b>",
 tip:"Do NOT type \u20B9 or commas inside the formula. Type plain 2000 and 500 \u2014 you will format it as currency in Task 26."},

{n:7,tag:"Function",title:"Use SUM to total Gross Sales, Discount Amount, Net Sales and Incentives",
 steps:[
  "Click <b>J27</b> (the first empty row under your data).",
  "Type <code>=SUM(J2:J26)</code> and press Enter.",
  "Copy J27 into <b>K27:L27</b>. In <b>N27</b>, enter <code>=SUM(N2:N26)</code>. Leave <b>M27</b> blank because Sales Status is text.",
  "Alternative: use <b>Alt + =</b> separately in J27, K27, L27 and N27. Check the selected range before pressing Enter.",
  "Bold row 27 to make it look like a total row."
 ],
 formula:"=SUM(J2:J26)",
 answer:"Gross <b>\u20B919,45,500</b> \u00B7 Discount <b>\u20B91,57,010</b> \u00B7 Net <b>\u20B917,88,490</b> \u00B7 Incentive <b>\u20B923,000</b>",
 tip:"If SUM returns 0, your numbers are stored as text. Select the column \u2192 Data \u2192 Text to Columns \u2192 Finish."},

{n:8,tag:"Function",title:"Use MAX to find the highest Net Sales value",
 steps:[
  "Click an empty cell, e.g. <b>P2</b>.",
  "Type <code>=MAX(L2:L26)</code> and press Enter.",
  "Label it in P1: <b>Highest Net Sales</b>."
 ],
 formula:"=MAX(L2:L26)",
 answer:"<b>\u20B92,02,500</b> \u2014 ORD119, Om, South, Laptop (5 \u00D7 45,000 less 10%).",
 tip:"To see WHICH order it is, use =INDEX(A2:A26,MATCH(MAX(L2:L26),L2:L26,0)) \u2192 returns ORD119."},

{n:9,tag:"Function",title:"Use MIN to find the lowest Net Sales value",
 steps:[
  "Click an empty cell, e.g. <b>P3</b>.",
  "Type <code>=MIN(L2:L26)</code> and press Enter.",
  "Label it: <b>Lowest Net Sales</b>."
 ],
 formula:"=MIN(L2:L26)",
 answer:"<b>\u20B94,000</b> \u2014 ORD106, Anaya, North, Notebook (50 \u00D7 80, 0% discount).",
 tip:"MIN ignores blanks and text. It only fails if the range contains error values."},

{n:10,tag:"Function",title:'Use SUMIF to total Net Sales for the West region',
 steps:[
  "Click an empty cell, e.g. <b>P5</b>.",
  'Type <code>=SUMIF(C2:C26,"West",L2:L26)</code> and press Enter.',
  "Label it <b>West Region Net Sales</b> in P4.",
  "Structure of SUMIF: (where to look, what to look for, what to add up)."
 ],
 formula:'=SUMIF(C2:C26,"West",L2:L26)',
 answer:"<b>\u20B96,65,790</b> from 7 West orders (ORD101, 105, 109, 113, 117, 122, 125).",
 tip:'The criteria can also be a cell reference: =SUMIF(C2:C26,P1,L2:L26). Text criteria need quotes; numbers do not.'},

{n:11,tag:"Function",title:"Use SUMIF to total Net Sales for the Electronics category",
 steps:[
  "Click an empty cell, e.g. <b>P7</b>.",
  'Type <code>=SUMIF(E2:E26,"Electronics",L2:L26)</code> and press Enter.',
  "Label it <b>Electronics Net Sales</b> in P6."
 ],
 formula:'=SUMIF(E2:E26,"Electronics",L2:L26)',
 answer:"<b>\u20B914,79,540</b> from 13 Electronics orders \u2014 82.7% of all revenue.",
 tip:"Check: Electronics + Furniture + Stationery = 14,79,540 + 2,81,270 + 27,680 = 17,88,490 \u2714"},

{n:12,tag:"Format",title:"Conditional formatting: green for Net Sales \u2265 \u20B91,00,000, red for below \u20B950,000",
 steps:[
  "Select <b>L2:L26</b> (the whole Net Sales column, no header).",
  "Home \u2192 <b>Conditional Formatting</b> \u2192 <b>New Rule</b> \u2192 <b>Format only cells that contain</b>. Choose <b>Cell Value</b> and <b>greater than or equal to</b>.",
  "Type <b>100000</b> \u2192 <b>Format</b> \u2192 choose a green fill and dark green font \u2192 OK \u2192 OK.",
  "With L2:L26 still selected: Conditional Formatting \u2192 Highlight Cells Rules \u2192 <b>Less Than</b>.",
  "Type <b>50000</b> \u2192 choose <b>Light Red Fill with Dark Red Text</b> \u2192 OK.",
  "Verify with Conditional Formatting \u2192 Manage Rules \u2014 the range must say $L$2:$L$26 on both rules."
 ],
 answer:"7 cells turn green (\u2265 \u20B91,00,000) and 12 cells turn red (< \u20B950,000). Values between \u20B950,000 and \u20B91,00,000 stay plain.",
 tip:"Never type the \u20B9 sign or a comma in the rule value \u2014 type 100000 and 50000 only."},

{n:13,tag:"Format",title:"Apply Data Bars to Net Sales and highlight the highest value",
 steps:[
  "Select <b>L2:L26</b>.",
  "Home \u2192 Conditional Formatting \u2192 <b>Data Bars</b> \u2192 Gradient Fill (Green).",
  "Now highlight the top value: with L2:L26 still selected, Conditional Formatting \u2192 <b>Top/Bottom Rules</b> \u2192 Top 10 Items.",
  "Change 10 to <b>1</b> in the box \u2192 choose a dark fill / bold format \u2192 OK.",
  "The longest bar and the dark cell both belong to ORD119 (\u20B92,02,500) \u2014 that is the highest Net Sales."
 ],
 answer:"Data bars scale automatically; the largest bar = <b>\u20B92,02,500</b> (ORD119).",
 tip:"Data bars are visual only \u2014 they change nothing in the cell value, so your SUM and pivots still work."},

{n:14,tag:"SortFilter",title:"Sort the complete dataset by Net Sales, Largest to Smallest",
 steps:[
  "Click the <b>Name Box</b> to the left of the formula bar, type <b>A1:N26</b> and press Enter to select only the data table.",
  "Data \u2192 <b>Sort</b>.",
  "Tick <b>My data has headers</b>.",
  "Sort by \u2192 <b>Net Sales</b> \u00B7 Order \u2192 <b>Largest to Smallest</b> \u2192 OK.",
  "Top row should now be <b>ORD119</b> (\u20B92,02,500) and the last row <b>ORD106</b> (\u20B94,000)."
 ],
 answer:"Sorted order starts: ORD119 2,02,500 \u2192 ORD109 1,71,000 \u2192 ORD101 1,62,000 \u2192 ORD125 1,49,040 \u2026",
 tip:"Always select the WHOLE table. Sorting a single column scrambles the other columns and destroys your data."},

{n:15,tag:"SortFilter",title:"Sort by Region A\u2192Z, then by Net Sales Largest to Smallest",
 steps:[
  "Select <b>A1:N26</b>.",
  "Data \u2192 Sort \u2192 tick <b>My data has headers</b>.",
  "Level 1: Sort by <b>Region</b>, Order <b>A to Z</b>.",
  "Click <b>Add Level</b>.",
  "Level 2: Sort by <b>Net Sales</b>, Order <b>Largest to Smallest</b> \u2192 OK.",
  "Result: East rows first (ORD120 1,19,700 at the top), then North, then South, then West (ORD109 1,71,000 at the top of West)."
 ],
 answer:"Groups appear alphabetically East \u2192 North \u2192 South \u2192 West, and inside each region the biggest Net Sales comes first.",
 tip:"Click <b>Options</b> in the Sort box to check \u201CSort left to right\u201D is OFF \u2014 it must be top-to-bottom here."},

{n:16,tag:"SortFilter",title:"Filter to show only West region records",
 steps:[
  "Click any cell inside the table, e.g. A1.",
  "Data \u2192 <b>Filter</b> (or press <b>Ctrl+Shift+L</b>). Drop-down arrows appear in row 1.",
  "Click the arrow on <b>Region</b> (C1).",
  "Uncheck <b>(Select All)</b>, then tick only <b>West</b> \u2192 OK.",
  "Excel shows only 7 rows: ORD101, 105, 109, 113, 117, 122, 125."
 ],
 answer:"7 West orders \u00B7 Net Sales total <b>\u20B96,65,790</b> \u00B7 Units 135.",
 tip:"Click the funnel icon \u2192 Clear Filter to bring all rows back. Never delete filtered rows to clean data."},

{n:17,tag:"SortFilter",title:"Filter Electronics orders that have High Sales Status",
 steps:[
  "Clear earlier filters first (Data \u2192 Clear). If filter arrows are missing, turn Filter on (Data \u2192 Filter).",
  "Category drop-down \u2192 tick only <b>Electronics</b> \u2192 OK.",
  "Sales Status drop-down \u2192 tick only <b>High</b> \u2192 OK.",
  "You should see exactly <b>7 rows</b>."
 ],
 answer:"ORD101 \u20B91,62,000 \u00B7 ORD103 \u20B91,32,480 \u00B7 ORD107 \u20B91,18,800 \u00B7 ORD109 \u20B91,71,000 \u00B7 ORD119 \u20B92,02,500 \u00B7 ORD120 \u20B91,19,700 \u00B7 ORD125 \u20B91,49,040. Total = <b>\u20B910,55,520</b>.",
 tip:"Filters on two columns work together (AND logic) \u2014 a row must satisfy both to stay visible."},

{n:18,tag:"SortFilter",title:"Filter records where Discount % is 10% or more",
 steps:[
  "Clear earlier filters first (Data \u2192 Clear), then click the arrow on <b>Discount %</b> (H1).",
  "Choose <b>Number Filters</b> \u2192 <b>Greater Than Or Equal To</b>.",
  "Type <b>0.1</b> (not 10 \u2014 the cell stores 0.1 for 10%) \u2192 OK.",
  "8 rows remain."
 ],
 answer:"ORD101, 104, 107, 110, 114, 118, 119, 123 \u2192 <b>8 orders</b>.",
 tip:"If you type 10 in that box you get zero rows \u2014 because 10 means 1000%. Always filter on the decimal value."},

{n:19,tag:"Pivot",title:"Pivot Table 1 \u2014 Region-wise Sum of Net Sales, Sum of Units and Count of Orders",
 steps:[
  "Select <b>A1:N26</b> (exclude total row 27) \u2192 Insert \u2192 <b>PivotTable</b> \u2192 confirm the source range \u2192 New Worksheet \u2192 OK.",
  "Drag <b>Region</b> into <b>Rows</b>.",
  "Drag <b>Net Sales</b> into <b>Values</b> \u2014 it should say \u201CSum of Net Sales\u201D.",
  "Drag <b>Units</b> into <b>Values</b> (Sum of Units).",
  "Drag <b>Order ID</b> into <b>Values</b> \u2192 click it \u2192 Value Field Settings \u2192 <b>Count</b>.",
  "Format <b>Sum of Net Sales</b> as currency. Keep <b>Sum of Units</b> and <b>Count of Orders</b> as whole numbers."
 ],
 answer:'<table class="mini"><tr><th>Region</th><th>Sum of Net Sales</th><th>Sum of Units</th><th>Count of Orders</th></tr><tr><td>East</td><td>\u20B93,14,400</td><td>122</td><td>6</td></tr><tr><td>North</td><td>\u20B92,20,140</td><td>86</td><td>6</td></tr><tr><td>South</td><td>\u20B95,88,160</td><td>163</td><td>6</td></tr><tr><td>West</td><td>\u20B96,65,790</td><td>135</td><td>7</td></tr><tr><td><b>Grand Total</b></td><td><b>\u20B917,88,490</b></td><td><b>506</b></td><td><b>25</b></td></tr></table>',
 tip:"If a value shows \u201CCount of Net Sales\u201D instead of \u201CSum\u201D, the column contains text instead of numbers."},

{n:20,tag:"Pivot",title:"Pivot Table 2 \u2014 Category in Rows, Sales Status in Columns, Sum of Net Sales in Values",
 steps:[
  "Select <b>A1:N26</b> on your original data sheet (renamed Sales_Data in Task 27), excluding total row 27 \u2192 Insert \u2192 PivotTable \u2192 New Worksheet.",
  "Drag <b>Category</b> into <b>Rows</b>.",
  "Drag <b>Sales Status</b> into <b>Columns</b>.",
  "Drag <b>Net Sales</b> into <b>Values</b> (Sum).",
  "Right-click the pivot \u2192 PivotTable Options \u2192 Layout \u2192 tick \u201CFor empty cells show 0\u201D.",
  "Add Data Bars or a colour scale if you want it to look visual."
 ],
 answer:'<table class="mini"><tr><th>Category</th><th>High</th><th>Normal</th><th>Total</th></tr><tr><td>Electronics</td><td>\u20B910,55,520</td><td>\u20B94,24,020</td><td>\u20B914,79,540</td></tr><tr><td>Furniture</td><td>0</td><td>\u20B92,81,270</td><td>\u20B92,81,270</td></tr><tr><td>Stationery</td><td>0</td><td>\u20B927,680</td><td>\u20B927,680</td></tr><tr><td><b>Grand Total</b></td><td><b>\u20B910,55,520</b></td><td><b>\u20B97,32,970</b></td><td><b>\u20B917,88,490</b></td></tr></table>',
 tip:"Every single High order comes from Electronics \u2014 the other two categories never cross \u20B91,00,000."},

{n:21,tag:"Pivot",title:"Pivot Table 3 \u2014 Salesperson with Sum of Net Sales, Sum of Incentives, Count of Orders (sorted)",
 steps:[
  "Select <b>A1:N26</b> on your original data sheet (renamed Sales_Data in Task 27), excluding total row 27 \u2192 Insert \u2192 PivotTable \u2192 New Worksheet.",
  "Drag <b>Salesperson</b> into <b>Rows</b>.",
  "Drag <b>Net Sales</b> into Values (Sum), <b>Incentive</b> into Values (Sum), <b>Order ID</b> into Values (Count).",
  "Right-click any Net Sales figure \u2192 <b>Sort</b> \u2192 <b>Largest to Smallest</b>.",
  "Format the money columns as currency."
 ],
 answer:'<table class="mini"><tr><th>Salesperson</th><th>Net Sales</th><th>Incentives</th><th>Orders</th></tr><tr><td>Om</td><td>\u20B93,73,500</td><td>\u20B94,000</td><td>2</td></tr><tr><td>Krish</td><td>\u20B92,82,780</td><td>\u20B93,000</td><td>3</td></tr><tr><td>Aarav</td><td>\u20B92,62,280</td><td>\u20B93,000</td><td>3</td></tr><tr><td>Dev</td><td>\u20B92,53,540</td><td>\u20B93,000</td><td>3</td></tr><tr><td>Myra</td><td>\u20B91,44,900</td><td>\u20B92,500</td><td>2</td></tr><tr><td>Riya</td><td>\u20B91,44,600</td><td>\u20B91,500</td><td>3</td></tr><tr><td>Yash</td><td>\u20B91,26,800</td><td>\u20B92,500</td><td>2</td></tr><tr><td>Kiara</td><td>\u20B976,740</td><td>\u20B91,000</td><td>2</td></tr><tr><td>Diya</td><td>\u20B967,830</td><td>\u20B91,500</td><td>3</td></tr><tr><td>Anaya</td><td>\u20B955,520</td><td>\u20B91,000</td><td>2</td></tr><tr><td><b>Total</b></td><td><b>\u20B917,88,490</b></td><td><b>\u20B923,000</b></td><td><b>25</b></td></tr></table>',
 tip:"Om earns the most with just 2 orders \u2014 proving that order VALUE matters more than order COUNT."},

{n:22,tag:"Analysis",title:"Which region generated the highest total Net Sales?",
 steps:[
  'Use the Task 19 pivot, or type <code>=SUMIF(C2:C26,"West",L2:L26)</code> four times with a different region each time.',
  "Compare the four totals.",
  "Write the answer under a heading \u201CRegion with highest Net Sales\u201D."
 ],
 formula:'=SUMIF(C2:C26,"West",L2:L26)',
 answer:"<b>West</b> \u2014 \u20B96,65,790 (37.2% of total revenue), ahead of South \u20B95,88,160, East \u20B93,14,400 and North \u20B92,20,140.",
 tip:"West wins even though it has only 135 units, because it sells the expensive Laptop and Phone lines."},

{n:23,tag:"Analysis",title:"Which product category generated the highest total Net Sales?",
 steps:[
  'Use the Task 20 pivot, or type <code>=SUMIF(E2:E26,"Electronics",L2:L26)</code> for each category.',
  "Compare Electronics, Furniture and Stationery."
 ],
 formula:'=SUMIF(E2:E26,"Electronics",L2:L26)',
 answer:"<b>Electronics</b> \u2014 \u20B914,79,540, which is 82.7% of total revenue. Furniture \u20B92,81,270 (15.7%), Stationery \u20B927,680 (1.5%).",
 tip:"It is also the only category that ever reaches the \u20B91,00,000 High threshold."},

{n:24,tag:"Analysis",title:"Which salesperson generated the highest Net Sales, and how many High orders do they have?",
 steps:[
  "Use the Task 21 pivot sorted Largest to Smallest \u2014 the top name is your answer.",
  'To count their High orders: <code>=COUNTIFS(B2:B26,"Om",M2:M26,"High")</code>.',
  "Write both answers under headings."
 ],
 formula:'=COUNTIFS(B2:B26,"Om",M2:M26,"High")',
 answer:"<b>Om</b> \u2014 \u20B93,73,500 from 2 orders, and <b>both</b> are High (ORD109 \u20B91,71,000 and ORD119 \u20B92,02,500).",
 tip:"Om is the only salesperson whose orders are 100% High status \u2014 worth mentioning in Task 25."},

{n:25,tag:"Analysis",title:"Suggest two strategies to improve the company's sales performance",
 steps:[
  "Look at what the numbers already told you: Electronics dominates, West leads, Om is top performer, total discount leakage is \u20B91,57,010 (8.07% of gross), and 18 of 25 orders sit below \u20B91,00,000.",
  "Write two clear, actionable strategies \u2014 each with a number to back it up.",
  "Put them in a text box or a \u201CRecommendations\u201D section on the Pivot_Analysis sheet."
 ],
 answer:"<b>Strategy 1 \u2014 Double down on Electronics in the West region.</b> Electronics is 82.7% of revenue and West is the top region (\u20B96,65,790). Give the West team more Laptop and Phone stock plus targets, and replicate Om's selling pattern across the other 9 salespeople.<br><br><b>Strategy 2 \u2014 Control discount leakage and push Normal orders above \u20B91,00,000.</b> Discounts cost \u20B91,57,010 (8.07% of gross) while 18 of 25 orders stay below the High threshold. Cap discretionary discounts at 10%, bundle low-value Stationery/Furniture orders into bigger packages, and set a minimum order value so more orders qualify for High status.",
 tip:"Examiners reward answers that quote actual figures from the pivot tables \u2014 always link the strategy back to a number."},

{n:26,tag:"Format",title:"Format currency in \u20B9, discounts as %, plus borders, bold headings and column widths",
 steps:[
  "Select <b>J2:L26</b> and <b>N2:N26</b> (hold Ctrl to select both) \u2192 <b>Ctrl+1</b> \u2192 Number \u2192 <b>Custom</b> \u2192 type <code>\u20B9#,##0</code> \u2192 OK.",
  "Select <b>H2:H26</b> \u2192 Ctrl+1 \u2192 <b>Percentage</b> \u2192 0 decimal places \u2192 OK.",
  "Select <b>G2:G26</b> (Unit Price) \u2192 Ctrl+1 \u2192 Currency \u2192 symbol \u20B9 \u2192 OK.",
  "Select <b>A1:N26</b> \u2192 Home \u2192 Borders \u2192 <b>All Borders</b>.",
  "Select <b>A1:N1</b> \u2192 ensure <b>Bold</b> is enabled (skip if already bold) \u2192 optionally add a fill colour.",
  "Select columns A:N \u2192 Home \u2192 Format \u2192 <b>AutoFit Column Width</b>.",
  "Freeze the header row: View \u2192 Freeze Panes \u2192 Freeze Top Row."
 ],
 answer:"Money cells show \u20B9; the Discount % column shows 10%, 5%, 8% etc. Digit grouping follows your Excel locale: choose <b>English (India)</b> in currency formatting for Indian-style grouping (\u20B917,88,490). Borders and bold headers make the sheet readable.",
 tip:"If \u20B9 appears as a weird symbol, pick a font like Calibri or Arial \u2014 the \u20B9 glyph may be missing in some fonts."},

{n:27,tag:"Setup",title:"Rename the sheet to Sales_Data, add a Pivot_Analysis sheet, save as Sales_Performance_Analysis.xlsx",
 steps:[
  "<b>Double-click</b> the sheet tab that says \u201CSheet1\u201D \u2192 type <b>Sales_Data</b> \u2192 press Enter.",
  "Click the <b>+</b> next to the tab (or Shift+F11) \u2192 double-click its tab \u2192 rename it <b>Pivot_Analysis</b>.",
  "Move all three pivot tables (Tasks 19, 20, 21) and your Task 22\u201325 answers onto the Pivot_Analysis sheet \u2014 cut the pivot, click the new sheet tab, paste.",
  "File \u2192 <b>Save As</b> \u2192 choose <b>Excel Workbook (*.xlsx)</b> \u2192 file name: <b>Sales_Performance_Analysis</b> \u2192 Save.",
  "Final check: the title bar should read Sales_Performance_Analysis.xlsx and the status bar must NOT say \u201CCompatibility Mode\u201D."
 ],
 answer:"Workbook saved as <b>Sales_Performance_Analysis.xlsx</b> with a <b>Sales_Data</b> sheet and a <b>Pivot_Analysis</b> sheet.",
 tip:"Never save as .csv \u2014 a CSV keeps only one sheet and destroys all formulas, formatting and pivots."}
];
