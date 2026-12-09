<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="html" encoding="UTF-8" indent="yes"/>

  <xsl:template match="/catalogo">
    <div class="catalogo">
      <div class="tarjetas">
        <xsl:for-each select="servicio">
          <xsl:sort select="number(precio)" data-type="number" order="ascending"/>
          <article class="tarjeta" id="{@id}">
            <xsl:if test="@destacado = 'si'">
              <span class="etiqueta">Popular</span>
            </xsl:if>
            <p class="tarjeta-cat"><xsl:value-of select="categoria"/></p>
            <h3><xsl:value-of select="nombre"/></h3>
            <p><xsl:value-of select="descripcion"/></p>
            <div class="tarjeta-pie">
              <span class="precio">RD$ <xsl:value-of select="precio"/></span>
              <span class="duracion"><xsl:value-of select="duracion"/> min</span>
            </div>
          </article>
        </xsl:for-each>
      </div>


      <h2 id="titulo-tabla">Lista de precios</h2>
      <div class="tabla-envoltura" role="region" aria-labelledby="titulo-tabla" tabindex="0">
        <table class="tabla">
          <caption>Servicios de <xsl:value-of select="@negocio"/>, precios en pesos dominicanos</caption>
          <thead>
            <tr>
              <th scope="col">Servicio</th>
              <th scope="col">Categoría</th>
              <th scope="col">Duración</th>
              <th scope="col">Precio</th>
            </tr>
          </thead>
          <tbody>
            <xsl:for-each select="servicio">
              <xsl:sort select="categoria"/>
              <tr>
                <th scope="row"><xsl:value-of select="nombre"/></th>
                <td><xsl:value-of select="categoria"/></td>
                <td><xsl:value-of select="duracion"/> min</td>
                <td>RD$ <xsl:value-of select="precio"/></td>
              </tr>
            </xsl:for-each>
          </tbody>
          <tfoot>
            <tr>
              <th scope="row" colspan="3">Total de servicios</th>
              <td><xsl:value-of select="count(servicio)"/></td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  </xsl:template>
</xsl:stylesheet>
