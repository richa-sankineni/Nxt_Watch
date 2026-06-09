import styled from 'styled-components'

export const GamingListItem = styled.li`
  background: none;
  width: 100%;
  display: flex;
  flex-direction: column;
  @media screen and (min-width: 768px) {
    width: 280px;
    marign-right: 20px;
  }
`

export const GamingThumbNailImage = styled.img`
  width: 100px;
  height: 300px;
  align-self: cenetr;
  @media screen and (min-width: 768px) {
    width: 280px;
  }
`

export const GamingContentSection = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  padding: 8px;
`

export const GamingTitle = styled.p`
  font-family: Roboto;
  font-size: 12px;
  font-weight: 500;
  color: ${props => props.textColor};
  margin-bottom: 0px;
`

export const GamingViewAndDate = styled.p`
  font-family: Roboto;
  font-size: 12px;
  color: ${props => props.textColor};
`
