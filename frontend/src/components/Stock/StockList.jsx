import { useState, useEffect } from 'react'
import styled from 'styled-components'
import StockForm from './StockForm'

const Container = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  width: 100%;
  overflow: hidden;
  padding: 10px;
`

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 10px;
  background: ${({ theme }) => theme.colors.secondary};
  border-radius: 4px 4px 0 0;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-bottom: none;
`

const SearchInput = styled.input`
  padding: 6px 10px;
  border-radius: 2px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  width: 300px;
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.text};
`

const EditButton = styled.button`
  padding: 6px 12px;
  background: ${({ theme, disabled }) => disabled ? theme.colors.disabled : theme.colors.accent};
  color: white;
  border: none;
  border-radius: 2px;
  cursor: ${({ disabled }) => disabled ? 'not-allowed' : 'pointer'};
  font-size: 0.9em;
`

const TableContainer = styled.div`
  flex: 1;
  overflow-y: auto;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-top: none;
`

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 0.9em;
`

const Th = styled.th`
  padding: 8px;
  text-align: left;
  background: ${({ theme }) => theme.colors.secondary};
  color: ${({ theme }) => theme.colors.text};
  border: 1px solid ${({ theme }) => theme.colors.border};
  cursor: pointer;
  user-select: none;
  font-weight: 600;
`

const Tr = styled.tr`
  transition: background-color 0.1s ease;

  &:nth-child(odd) {
    background: ${({ theme }) => theme.colors.tableOddRow};
  }
  &:nth-child(even) {
    background: ${({ theme }) => theme.colors.tableEvenRow};
  }
  &:hover {
    background: ${({ theme }) => theme.colors.tableHover};
  }
  ${({ selected, theme }) => selected && `
    background: ${theme.colors.tableSelected} !important;
    outline: 2px solid ${theme.colors.tableSelectedBorder};
    z-index: 1;
  `}
`

const Td = styled.td`
  padding: 4px 8px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  vertical-align: middle;
  color: ${({ theme }) => theme.colors.text};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`

const StockList = ({ selectedItem, onSelectItem }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [currentItem, setCurrentItem] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'asc' })

  const [items, setItems] = useState([])

  const fetchItems = async () => {
    try {
      const response = await fetch('http://localhost:8080/api/stock')
      if (response.ok) {
        const data = await response.json()
        setItems(data)
      }
    } catch (error) {
      console.error('Error fetching items:', error)
    }
  }

  useEffect(() => {
    fetchItems()
  }, [])

  const handleDelete = async () => {
    if (!selectedItem) return
    if (window.confirm(`Deletar item "${selectedItem.name}"?`)) {
      try {
        const response = await fetch(`http://localhost:8080/api/stock/${selectedItem.id}`, {
          method: 'DELETE'
        })
        if (response.ok) {
          fetchItems()
          onSelectItem(null)
        }
      } catch (error) {
        console.error('Error deleting item:', error)
      }
    }
  }

  const handleEditClick = () => {
    setCurrentItem(selectedItem)
    setIsEditing(true)
  }

  const handleSaveItem = () => {
    setIsEditing(false)
    onSelectItem(null)
    fetchItems()
  }

  const handleSort = (key) => {
    let direction = 'asc'
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc'
    }
    setSortConfig({ key, direction })
  }

  const sortedItems = [...items].sort((a, b) => {
    if (a[sortConfig.key] < b[sortConfig.key]) {
      return sortConfig.direction === 'asc' ? -1 : 1
    }
    if (a[sortConfig.key] > b[sortConfig.key]) {
      return sortConfig.direction === 'asc' ? 1 : -1
    }
    return 0
  })

  const filteredItems = sortedItems.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <Container>
      <Header>
        <SearchInput
          type="text"
          placeholder="Pesquisar itens..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <div style={{ display: 'flex', gap: '10px' }}>
          <EditButton onClick={() => { setCurrentItem(null); setIsEditing(true); }}>
            Adicionar
          </EditButton>
          <EditButton
            disabled={!selectedItem}
            onClick={handleEditClick}
          >
            Editar
          </EditButton>
          <EditButton
            disabled={!selectedItem}
            onClick={handleDelete}
            style={{ backgroundColor: '#ff1744' }}
          >
            Excluir
          </EditButton>
        </div>
      </Header>

      <TableContainer>
        <Table>
          <thead>
            <Tr>
              <Th onClick={() => handleSort('name')}>Nome do Item</Th>
              <Th onClick={() => handleSort('supplier')}>Fornecedor</Th>
              <Th onClick={() => handleSort('quantity')}>Quantidade</Th>
              <Th onClick={() => handleSort('cost')}>Preço de Custo</Th>
              <Th onClick={() => handleSort('shipping')}>Custo de Frete</Th>
            </Tr>
          </thead>
          <tbody>
            {filteredItems.map(item => (
              <Tr
                key={item.id}
                selected={selectedItem?.id === item.id}
                onClick={() => onSelectItem(item)}
              >
                <Td>{item.name}</Td>
                <Td>{item.supplier}</Td>
                <Td>{item.quantity}</Td>
                <Td>R$ {(item.cost || 0).toFixed(2)}</Td>
                <Td>R$ {(item.shipping || 0).toFixed(2)}</Td>
              </Tr>
            ))}
          </tbody>
        </Table>
      </TableContainer>

      {isEditing && (
        <StockForm
          item={currentItem}
          onSave={handleSaveItem}
          onCancel={() => setIsEditing(false)}
        />
      )}
    </Container>
  )
}

export default StockList
