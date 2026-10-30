# frozen_string_literal: true

module ScoreboardHelper
  # Used to build the `data-order` attribute for dataTables'
  # initial sort. It's a two-element array with the first element being
  # the column index, and the second element being "asc"
  # or "desc". See https://datatables.net/ref/core/option/order
  #
  # [[column_index, ("asc" | "desc")]]
  #
  # ParticipantName | Man1 | Man2 | ... | ManN           | OJ | ManTotal | CC | Quiz | Total
  # 0               | 1    | 2    | ... | Maneuver.count | +1 | +2       | +3 | +4   | +5
  def sort_list(sort_order)
    case sort_order
    when :total_score, nil
      [[Maneuver.count + 5, 'desc']]
    when :maneuver_score
      [[Maneuver.count + 2, 'desc']]
    when :participant_number
      [[0, 'asc']]
    end
  end

  # Used to support JS math and sorting in tableSorter.
  # * `data-score` is the value for performing math
  #   (a blank score is the same as a zero score for purposes of summing).
  # * `data-order` is the default value for sorting the table. A blank score is
  #   "lower" than all other scores (including possibly negative scores).
  #   `-9999` is much lower than anyone could possibly get on a maneuver;
  #   it's the same as the time penalty you would get if you took 2:53:39
  #   to complete the course.
  def score_data(record)
    return { order: -9999, score: 0 } if record.blank?

    { order: record.score, score: record.score }
  end

  def score_cell(record, new:, edit: nil, allowed: false)
    if record.present?
      link_to_if (allowed && edit.present?), record.score, edit
    else
      link_to_if allowed, '&mdash;'.html_safe, new
    end
  end
end
