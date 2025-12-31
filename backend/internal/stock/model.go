package stock

type StockItem struct {
	ID       int     `json:"id"`
	Name     string  `json:"name"`
	Supplier string  `json:"supplier"`
	Quantity int     `json:"quantity"`
	Cost     float64 `json:"cost"`
	Shipping float64 `json:"shipping"`
	Image    string  `json:"image"`
}
