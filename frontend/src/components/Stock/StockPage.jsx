import { useState } from 'react'
import styled from 'styled-components'
import StockList from './StockList'

const PageContainer = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  width: 100%;
  padding: 20px;
  overflow: hidden;
`

const StockPage = () => {
  const [selectedItem, setSelectedItem] = useState(null)

  return (
    <PageContainer>
      <StockList
        selectedItem={selectedItem}
        onSelectItem={setSelectedItem}
      />
    </PageContainer>
  )
}

export default StockPage
